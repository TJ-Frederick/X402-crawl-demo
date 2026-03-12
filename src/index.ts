import { getFrontendHtml } from './frontend';
import {
  createPublicClient,
  createWalletClient,
  http,
  type Hex,
  type Address,
} from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import {
  radius,
  RADIUS_RPC,
  corsHeaders,
  getPaymentRequirements,
  verifyAndSettle,
  queueSettlement,
} from './x402';

interface Env {
  PAYMENT_ADDRESS: string;
  CF_API_TOKEN: string;
  CF_ACCOUNT_ID: string;
  SETTLEMENT_PRIVATE_KEY: string;
}

// ── CF Browser Rendering Crawl ──

async function performCrawl(
  env: Env,
  targetUrl: string,
  formats?: string[],
  render?: boolean,
): Promise<{ ok: true; data: any } | { ok: false; error: string }> {
  const cfBase = `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/browser-rendering/crawl`;

  // Start crawl job
  const startRes = await fetch(cfBase, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.CF_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url: targetUrl,
      limit: 1,
      formats: formats || ['markdown'],
      render: render !== undefined ? render : false,
    }),
  });

  if (!startRes.ok) {
    const errText = await startRes.text();
    return { ok: false, error: `CF crawl start failed (${startRes.status}): ${errText}` };
  }

  const startData: any = await startRes.json();
  if (!startData.success || !startData.result) {
    return { ok: false, error: 'CF crawl start returned no result' };
  }

  const jobId = startData.result;

  // Poll for results (60s wall-clock timeout, 1s intervals after initial 2s wait)
  const TIMEOUT_MS = 60_000;
  const POLL_INTERVAL = 1_000;
  const INITIAL_WAIT = 2_000;

  const pollStart = Date.now();
  let lastPollStatus = '';
  let lastJobStatus = '';
  let lastRecordCount = 0;
  let jobFound = false;

  // Skip dead zone where CF always returns 404
  await new Promise(r => setTimeout(r, INITIAL_WAIT));

  while (Date.now() - pollStart < TIMEOUT_MS) {
    // Lightweight poll — only need status, not full record
    const pollRes = await fetch(`${cfBase}/${jobId}?limit=1`, {
      headers: { 'Authorization': `Bearer ${env.CF_API_TOKEN}` },
    });

    if (!pollRes.ok) {
      lastPollStatus = `http_${pollRes.status}`;
      await new Promise(r => setTimeout(r, POLL_INTERVAL));
      continue;
    }

    const pollData: any = await pollRes.json();
    if (!pollData.success) {
      lastPollStatus = `cf_error: ${JSON.stringify(pollData.errors)}`;
      await new Promise(r => setTimeout(r, POLL_INTERVAL));
      continue;
    }

    const job = pollData.result;
    jobFound = true;
    lastJobStatus = job.status || 'unknown';
    lastRecordCount = job.records?.length || 0;

    if (job.records && job.records.length > 0) {
      const record = job.records[0];
      lastPollStatus = `record_status=${record.status}`;
      if (record.status === 'completed') {
        // Fetch the full record with markdown/html/metadata
        const fullRes = await fetch(`${cfBase}/${jobId}`, {
          headers: { 'Authorization': `Bearer ${env.CF_API_TOKEN}` },
        });
        const fullData: any = await fullRes.json();
        if (fullData.success && fullData.result?.records?.[0]) {
          return { ok: true, data: fullData.result.records[0] };
        }
        return { ok: true, data: record };
      }
    } else {
      lastPollStatus = `no_records, job_status=${job.status}, finished=${job.finished}`;
    }

    if (job.status === 'errored' || job.status === 'cancelled_due_to_timeout' || job.status === 'cancelled_due_to_limits') {
      return { ok: false, error: `Crawl job ${job.status}` };
    }

    await new Promise(r => setTimeout(r, POLL_INTERVAL));
  }

  return { ok: false, error: `Crawl timed out after 60s (jobId=${jobId}, lastPoll=${lastPollStatus}, jobStatus=${lastJobStatus}, records=${lastRecordCount}, jobFound=${jobFound})` };
}

// ── Worker Entry ──

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    // Derive settlement wallet (lazy — only if secret is configured)
    let settlementAccount: ReturnType<typeof privateKeyToAccount> | null = null;
    let settlementAddress = '';
    if (env.SETTLEMENT_PRIVATE_KEY) {
      try {
        settlementAccount = privateKeyToAccount(env.SETTLEMENT_PRIVATE_KEY as Hex);
        settlementAddress = settlementAccount.address;
      } catch (e: any) {
        return Response.json(
          { error: 'Invalid SETTLEMENT_PRIVATE_KEY: ' + e.message },
          { status: 500, headers: corsHeaders() },
        );
      }
    }

    // Health check
    if (url.pathname === '/api/health') {
      return Response.json(
        { status: 'ok', settlement_address: settlementAddress || 'not configured' },
        { headers: corsHeaders() },
      );
    }

    // Main endpoint: POST /api/crawl
    if (url.pathname === '/api/crawl' && request.method === 'POST') {
      // Parse request body
      let body: { url: string; formats?: string[]; render?: boolean };
      try {
        body = await request.json() as any;
      } catch {
        return Response.json(
          { error: 'Invalid JSON body' },
          { status: 400, headers: corsHeaders() },
        );
      }

      // Validate URL
      if (!body.url || (!body.url.startsWith('http://') && !body.url.startsWith('https://'))) {
        return Response.json(
          { error: 'URL must start with http:// or https://' },
          { status: 400, headers: corsHeaders() },
        );
      }

      const paymentAddress = env.PAYMENT_ADDRESS as Address;
      const paymentHeader = request.headers.get('X-Payment');

      // No payment → 402
      if (!paymentHeader) {
        const resource = url.toString();
        return Response.json(
          getPaymentRequirements(resource, body.url, paymentAddress),
          { status: 402, headers: { ...corsHeaders(), 'Content-Type': 'application/json' } },
        );
      }

      // Require settlement wallet for payment processing
      if (!settlementAccount) {
        return Response.json(
          { error: 'Settlement wallet not configured (SETTLEMENT_PRIVATE_KEY missing)' },
          { status: 500, headers: corsHeaders() },
        );
      }

      // Create viem clients for settlement
      const publicClient = createPublicClient({ chain: radius, transport: http(RADIUS_RPC) });
      const walletClient = createWalletClient({
        chain: radius,
        transport: http(RADIUS_RPC),
        account: settlementAccount,
      });

      // Verify and settle payment (queued to prevent nonce clashes under concurrent load)
      const result = await queueSettlement(() =>
        verifyAndSettle(paymentHeader, paymentAddress, settlementAccount!, publicClient, walletClient)
      );
      if (!result.ok) {
        return Response.json(
          { error: result.error },
          { status: result.status, headers: corsHeaders() },
        );
      }

      // Payment settled — now crawl (runs outside the queue, overlaps with other settlements)
      const crawlT0 = Date.now();
      const crawlResult = await performCrawl(env, body.url, body.formats, body.render);
      const crawlMs = Date.now() - crawlT0;

      if (!crawlResult.ok) {
        // Payment was taken but crawl failed — return tx_hash with error
        return Response.json(
          {
            error: crawlResult.error,
            tx_hash: result.txHash,
            settlement_time_ms: result.settlementMs,
            crawl_time_ms: crawlMs,
            note: 'Payment was settled but crawl failed. Non-refundable.',
          },
          { status: 502, headers: corsHeaders() },
        );
      }

      const record = crawlResult.data;
      const usedRender = body.render !== undefined ? body.render : false;
      return Response.json(
        {
          url: record.url || body.url,
          status: 'completed',
          title: record.metadata?.title || null,
          markdown: record.markdown || null,
          html: record.html || null,
          metadata: record.metadata || null,
          request_cost: '$0.01',
          settlement_network: 'Radius',
          settlement_time_ms: result.settlementMs,
          crawl_time_ms: crawlMs,
          tx_hash: result.txHash,
          ...(usedRender && { render_note: 'render:true enables JavaScript execution, which increases crawl time. Use render:false for static pages.' }),
        },
        { headers: { ...corsHeaders(), 'Content-Type': 'application/json' } },
      );
    }

    // Frontend
    if ((url.pathname === '/' || url.pathname === '') && request.method === 'GET') {
      return new Response(getFrontendHtml(env.PAYMENT_ADDRESS, settlementAddress || 'not-configured'), {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    return Response.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() });
  },
};
