# ANTOM integration plan (not implemented in V1)

> **Status: not implemented.** This document is a specification for the next phase.
> V1 ships an *enquiry* flow only. No card data is collected, no payment SDK is
> loaded, and `src/lib/payments/index.ts` throws `PaymentsNotConfiguredError` if
> anything calls it. Do not switch checkout on before every item in
> [Pre-launch checklist](#9-pre-launch-checklist) is ticked.

---

## 1. Why ANTOM

ANTOM is the intended payment service provider for GB/UK settlement. The store is
built so the provider sits behind one seam (`src/lib/payments`), which means:

- the UI, cart and product code never import a provider SDK directly;
- swapping provider means re-implementing one interface, not rewriting checkout;
- money stays integer pence end to end, matching `Order`/`PaymentIntent` types.

## 2. Current architecture (V1, as built)

```
Browser (localStorage basket)
   └── /contact  ──POST JSON──> NEXT_PUBLIC_ENQUIRY_ENDPOINT
                                  (form provider / serverless fn / CRM)
```

No server-side session, no cookie, no database. The basket lives only in the
shopper's browser under `feifan2020:cart:v1`.

## 3. Target architecture (V2, with payments)

```
Browser ──POST /api/checkout──> Next.js Route Handler (server)
                                  ├─ re-price basket from src/data/products.ts
                                  ├─ create Order (status: pending-payment)
                                  └─ ANTOM create payment intent (server SDK)
                                        └── returns redirectUrl
Browser ──redirect──> ANTOM hosted checkout ──> returnUrl (/order/[id])
ANTOM ──webhook──> /api/payments/antom/webhook (signature verified)
                     └─ mark order paid → email confirmation → fulfilment queue
```

Key decision: **hosted checkout / redirect flow.** Card fields stay on ANTOM's
domain, which keeps this site out of PCI DSS SAQ-D scope (SAQ-A applies).

## 4. Environment variables

Server-only (never `NEXT_PUBLIC_*`):

| Variable | Purpose |
| --- | --- |
| `ANTOM_MERCHANT_ID` | Merchant identifier issued by ANTOM |
| `ANTOM_STORE_ID` | Store/terminal identifier |
| `ANTOM_API_KEY` | Server API key — rotate on any suspicion of leak |
| `ANTOM_WEBHOOK_SECRET` | HMAC secret used to verify webhook signatures |
| `ANTOM_ENV` | `sandbox` \| `production` |

Public (safe to expose):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_PAYMENTS_ENABLED` | Feature flag; checkout stays hidden when not `"true"` |
| `NEXT_PUBLIC_SITE_URL` | Used to build absolute `returnUrl` / `cancelUrl` |

Add all of these to `.env.local` locally and to the hosting provider's encrypted
environment settings for preview and production separately.

## 5. Implementation steps

1. **Contract first.** `src/types/payment.ts` already defines
   `PaymentIntentRequest` / `PaymentIntentResult` / `PaymentWebhookEvent`. Keep the
   shapes; only the implementation changes.
2. **Provider adapter.** Create `src/lib/payments/antom.ts` that implements
   `PaymentProvider`. It must:
   - read config from `process.env` at call time (not module load);
   - send `Idempotency-Key` on every create call;
   - pass `amount.valuePence * 1` — integers only, never `toFixed`/`parseFloat`;
   - map provider states to `PaymentStatus`.
3. **Server route** `POST /api/checkout`:
   - validate the payload server-side (`zod` or hand-rolled guards);
   - **re-price every line from `src/data/products.ts`** — never trust the client;
   - reject any `null` price with `409` (an unpriced item cannot be charged);
   - store the order (DB/TMS) before calling ANTOM, so a provider timeout does not
     lose the order;
   - return `{ redirectUrl }` or `{ clientSecret }`.
4. **Webhook** `POST /api/payments/antom/webhook`:
   - read the **raw body** (disable body parsing / use `request.text()`);
   - verify the signature against `ANTOM_WEBHOOK_SECRET`;
   - be idempotent on event id (replay-safe);
   - only flip an order to `paid` from here, never from the browser redirect.
5. **UI**: enable the `Checkout` button behind `isPaymentsEnabled()`, add
   `/checkout` + `/order/[id]` pages, keep the enquiry path alive for
   quote-based and bulk orders.
6. **Emails**: order confirmation on `paid`, plus a failure notice on
   `payment.failed`.

## 6. Money rules (non-negotiable)

- All amounts are **integer pence**. `2450` = £24.50.
- Format for display only, via `formatPence()` in `src/lib/format.ts`.
- Totals are recalculated on the server. The client total is advisory.
- Currency is fixed to `GBP` in `types/order.ts` and `types/payment.ts`.
- Any product with `pricePence === null` must block checkout, not default to 0.

## 7. Security checklist

- [ ] No secret is referenced in a client component or `NEXT_PUBLIC_*` var
- [ ] Webhook signature verified before any state change
- [ ] Webhook handler is idempotent
- [ ] Amounts re-derived server-side from the catalogue
- [ ] `returnUrl`/`cancelUrl` built from a trusted base URL, not from the request body
- [ ] Rate limiting on `/api/checkout`
- [ ] CSP and `Referrer-Policy` reviewed once a payment domain is in `script-src`/`frame-src`
- [ ] Logs never contain full card data or API keys
- [ ] Test-mode keys never deployed to production

## 8. Test plan (sandbox)

1. Successful payment → webhook `payment.succeeded` → order `paid` → confirmation.
2. Declined card → order stays `pending-payment`, shopper sees a retry path.
3. Shopper abandons checkout → order expires after the quote validity window.
4. Duplicate webhook delivery → single state transition (idempotency).
5. Webhook with a tampered signature → rejected, 401, nothing changes.
6. Client sends a hacked price in the basket → server charges the catalogue price.
7. Basket contains an unpriced product → checkout blocked with a clear message.
8. Refund issued in the ANTOM dashboard → `payment.refunded` reflected locally.

## 9. Pre-launch checklist

- [ ] ANTOM merchant account approved and KYC complete
- [ ] UK VAT position confirmed (and `vatNumber` filled in `src/data/site.ts`)
- [ ] Refund/chargeback process agreed (who action sits with)
- [ ] Trading address, support email and phone published on the site
- [ ] Terms, Privacy and Returns pages reviewed by a UK-qualified adviser
- [ ] All ten products have approved `pricePence` values
- [ ] Webhook endpoint reachable over HTTPS with a valid certificate
- [ ] Sandbox test plan above completed and signed off

Until every box is ticked, `NEXT_PUBLIC_PAYMENTS_ENABLED` stays unset and the
storefront keeps saying, honestly, that online payment is not available yet.
