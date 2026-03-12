import {
  createPublicClient,
  createWalletClient,
  http,
  defineChain,
  parseAbi,
  hexToSignature,
  recoverTypedDataAddress,
  type Hex,
  type Address,
} from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

// ── Constants ──

export const TOKEN_ADDRESS = '0x33ad9e4bd16b69b5bfded37d8b5d9ff9aba014fb' as Address;
export const AMOUNT = '10000'; // $0.01 SBC (6 decimals)
export const RADIUS_RPC = 'https://rpc.radiustech.xyz/cebu04iqsbb2xhuklnlnj68amqfukg8ayl32tuwga9ldsuf2';

export const radius = defineChain({
  id: 723,
  name: 'Radius',
  nativeCurrency: { name: 'RUSD', symbol: 'RUSD', decimals: 18 },
  rpcUrls: { default: { http: [RADIUS_RPC] } },
});

export const SBC_ABI = parseAbi([
  'function permit(address owner, address spender, uint256 value, uint256 deadline, uint8 v, bytes32 r, bytes32 s)',
  'function transferFrom(address from, address to, uint256 amount) returns (bool)',
  'function nonces(address owner) view returns (uint256)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function balanceOf(address account) view returns (uint256)',
]);

const PERMIT_TYPES = {
  Permit: [
    { name: 'owner', type: 'address' },
    { name: 'spender', type: 'address' },
    { name: 'value', type: 'uint256' },
    { name: 'nonce', type: 'uint256' },
    { name: 'deadline', type: 'uint256' },
  ],
} as const;

const PERMIT_DOMAIN = {
  name: 'Stable Coin',
  version: '1',
  chainId: 723,
  verifyingContract: TOKEN_ADDRESS,
} as const;

// ── Helpers ──

export function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Payment',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  };
}

export function getPaymentRequirements(resource: string, targetUrl: string, paymentAddress: string) {
  return {
    accepts: [
      {
        scheme: 'exact',
        network: 'eip155:723',
        maxAmountRequired: AMOUNT,
        resource,
        description: `Web crawl for ${targetUrl}`,
        payTo: paymentAddress,
        maxTimeoutSeconds: 300,
        asset: TOKEN_ADDRESS,
        extra: {
          assetTransferMethod: 'erc2612',
          name: 'Stable Coin',
          version: '1',
        },
      },
    ],
    x402Version: 2,
  };
}

// ── Settlement Queue ──
// Serializes on-chain txs within the Worker isolate to prevent nonce clashes.
// Each settlement completes (permit + transferFrom) before the next starts.

let settlementQueue: Promise<void> = Promise.resolve();

export function queueSettlement<T>(fn: () => Promise<T>): Promise<T> {
  const result = settlementQueue.then(fn);
  // Swallow errors so one failed settlement doesn't block the queue
  settlementQueue = result.then(() => {}, () => {});
  return result;
}

// ── Verify & Settle ──

export async function verifyAndSettle(
  xPaymentHeader: string,
  paymentAddress: Address,
  settlementAccount: ReturnType<typeof privateKeyToAccount>,
  publicClient: ReturnType<typeof createPublicClient>,
  walletClient: ReturnType<typeof createWalletClient>,
): Promise<{ ok: true; txHash: Hex; settlementMs: number } | { ok: false; error: string; status: number }> {
  const t0 = Date.now();

  // Step 1: Decode X-Payment header
  let payment: any;
  try {
    payment = JSON.parse(atob(xPaymentHeader));
  } catch {
    return { ok: false, error: 'Invalid X-Payment header', status: 400 };
  }

  // Step 2: Validate top-level fields
  if (payment.x402Version !== 2) {
    return { ok: false, error: 'Unsupported x402 version', status: 400 };
  }
  if (payment.accepted?.scheme !== 'exact') {
    return { ok: false, error: 'Unsupported payment scheme', status: 400 };
  }
  if (payment.accepted?.network !== 'eip155:723') {
    return { ok: false, error: 'Wrong network, expected eip155:723', status: 400 };
  }

  const auth = payment.payload?.authorization;
  const signature = payment.payload?.signature as Hex;
  if (!auth || !signature) {
    return { ok: false, error: 'Missing payload.authorization or payload.signature', status: 400 };
  }

  // Step 3: Validate authorization fields
  const owner = auth.from as Address;
  const spender = auth.to as Address;
  const value = BigInt(auth.value);
  const deadline = BigInt(auth.validBefore);
  const nonce = BigInt(auth.nonce);

  if (spender.toLowerCase() !== settlementAccount.address.toLowerCase()) {
    return { ok: false, error: `Spender mismatch: expected ${settlementAccount.address}`, status: 402 };
  }
  if (value < BigInt(AMOUNT)) {
    return { ok: false, error: `Insufficient value: ${value} < ${AMOUNT}`, status: 402 };
  }
  if (Date.now() / 1000 >= Number(deadline)) {
    return { ok: false, error: 'Permit deadline expired', status: 402 };
  }

  // Step 4: Recover signer from EIP-712 signature
  let recoveredAddress: Address;
  try {
    recoveredAddress = await recoverTypedDataAddress({
      domain: PERMIT_DOMAIN,
      types: PERMIT_TYPES,
      primaryType: 'Permit',
      message: {
        owner,
        spender,
        value,
        nonce,
        deadline,
      },
      signature,
    });
  } catch (e: any) {
    return { ok: false, error: 'Signature recovery failed: ' + e.message, status: 402 };
  }

  if (recoveredAddress.toLowerCase() !== owner.toLowerCase()) {
    return { ok: false, error: `Signer mismatch: recovered ${recoveredAddress}, expected ${owner}`, status: 402 };
  }

  // Step 5: Split signature into v, r, s
  const { v, r, s } = hexToSignature(signature);

  // Fetch gas price (Radius EIP-1559 fee estimation returns 0, so use legacy gasPrice)
  const gasPrice = await publicClient.getGasPrice();
  const gasPriceWithBuffer = gasPrice + gasPrice / 5n; // +20% buffer

  // Step 6: Submit permit() transaction
  let permitTxHash: Hex;
  try {
    permitTxHash = await walletClient.writeContract({
      address: TOKEN_ADDRESS,
      abi: SBC_ABI,
      functionName: 'permit',
      args: [owner, spender, value, deadline, Number(v), r, s],
      chain: radius,
      account: settlementAccount,
      gasPrice: gasPriceWithBuffer,
    });
    const permitReceipt = await publicClient.waitForTransactionReceipt({ hash: permitTxHash, timeout: 15_000 });
    if (permitReceipt.status === 'reverted') {
      return { ok: false, error: 'Permit tx reverted on-chain: ' + permitTxHash, status: 502 };
    }
  } catch (e: any) {
    return { ok: false, error: 'Permit tx failed: ' + e.message, status: 502 };
  }

  // Step 6b: Poll for allowance propagation (handles RPC lag across load-balanced nodes)
  for (let i = 0; i < 5; i++) {
    const allowance = await publicClient.readContract({
      address: TOKEN_ADDRESS,
      abi: SBC_ABI,
      functionName: 'allowance',
      args: [owner, settlementAccount.address],
    });
    if (allowance >= BigInt(AMOUNT)) break;
    if (i === 4) {
      return { ok: false, error: `Allowance not visible after polling (permit tx: ${permitTxHash})`, status: 502 };
    }
    await new Promise(r => setTimeout(r, 200));
  }

  // Step 7: Submit transferFrom() with retry (handles stale gas estimation + transient reverts)
  let transferTxHash: Hex | undefined;
  let lastTransferError = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise(r => setTimeout(r, 500));
    try {
      transferTxHash = await walletClient.writeContract({
        address: TOKEN_ADDRESS,
        abi: SBC_ABI,
        functionName: 'transferFrom',
        args: [owner, paymentAddress, BigInt(AMOUNT)],
        chain: radius,
        account: settlementAccount,
        gasPrice: gasPriceWithBuffer,
      });
      const transferReceipt = await publicClient.waitForTransactionReceipt({ hash: transferTxHash, timeout: 15_000 });
      if (transferReceipt.status === 'reverted') {
        lastTransferError = 'reverted on-chain: ' + transferTxHash;
        continue;
      }
      return { ok: true, txHash: transferTxHash, settlementMs: Date.now() - t0 };
    } catch (e: any) {
      lastTransferError = e.message;
    }
  }

  return { ok: false, error: 'TransferFrom failed after 3 attempts (permit ok: ' + permitTxHash + '): ' + lastTransferError, status: 502 };
}
