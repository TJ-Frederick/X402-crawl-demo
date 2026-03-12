# X402 Crawl Demo

## Project Context
This is a vibecoding project. Claude should operate autonomously:
- Install dependencies without asking
- Create files and directories as needed
- Run dev servers, builds, and tests freely
- Make architectural decisions and proceed (explain after, not before)
- Fix errors and iterate without waiting for approval
- Use best judgment on technology choices

## What This Is
A pay-per-crawl web scraping API built as a Cloudflare Worker. Users pay $0.01 SBC per crawl via x402 micropayments on the Radius network. No API key or signup required — payment is the authentication.

## Stack
- **Runtime**: Cloudflare Workers (Wrangler)
- **Language**: TypeScript
- **Blockchain**: viem for Radius chain interactions (chain ID 723)
- **Crawling**: Cloudflare Browser Rendering API (server-side, via CF REST API)
- **Frontend**: Inline HTML served from the worker (no build step, no framework)

## Architecture
- `src/index.ts` — Worker entry point. Handles routing, x402 payment verification/settlement, and crawl orchestration
- `src/frontend.ts` — Exports `getFrontendHtml()` which returns the full single-page frontend as an HTML string
- `wrangler.toml` — Worker config with `PAYMENT_ADDRESS` env var
- `.dev.vars` — Local secrets: `CF_API_TOKEN`, `CF_ACCOUNT_ID`, `SETTLEMENT_PRIVATE_KEY`

## API Endpoints
- `GET /` — Frontend UI
- `POST /api/crawl` — Main crawl endpoint. Returns 402 with payment requirements if no `X-Payment` header; settles payment then crawls if header present
- `GET /api/health` — Health check (returns settlement address)

## Payment Flow (x402)
1. Client POSTs to `/api/crawl` without payment → gets 402 with payment requirements
2. Client signs an ERC-2612 permit for 10,000 SBC units ($0.01) granting the settlement wallet a one-time allowance
3. Client re-sends POST with base64-encoded `X-Payment` header containing the signed permit
4. Server verifies the permit signature, submits `permit()` + `transferFrom()` on-chain, then performs the crawl

## Key Constants
- **SBC Token**: `0x33ad9e4bd16b69b5bfded37d8b5d9ff9aba014fb` (6 decimals)
- **Batch Contract** (frontend swarm): `0x71e14b65a8305a9a95a675abccb993f929b53885`
- **Radius Chain ID**: 723
- **Cost**: 10,000 units = $0.01 per crawl
- **Permit domain**: name="Stable Coin", version="1"

## Commands
- `npm run dev` — Start local dev server via `wrangler dev`
- `npm run deploy` — Deploy to Cloudflare via `wrangler deploy`

## Conventions
- Keep it simple and working over perfect
- Commit often if git is initialized
- Prefer TypeScript where applicable
- Frontend is a single HTML string in `src/frontend.ts` — loads viem from esm.sh CDN
- No external facilitator service — payment verification and settlement happen inline in the worker
