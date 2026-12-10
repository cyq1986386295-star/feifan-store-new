/**
 * Payment domain types - reserved for the ANTOM integration.
 *
 * Nothing in V1 imports these at runtime: the checkout does not exist yet and no
 * card data is ever collected by this storefront. Keep secrets server-side only.
 */

export type PaymentProviderId = "antom" | "manual-invoice";

export type PaymentStatus =
  | "not-started"
  | "requires-action"
  | "processing"
  | "succeeded"
  | "failed"
  | "cancelled"
  | "refunded"
  | "partially-refunded";

export interface PaymentAmount {
  /** Integer pence - never a float. */
  valuePence: number;
  currency: "USD";
}

export interface PaymentIntentRequest {
  orderId: string;
  amount: PaymentAmount;
  /** Where the provider should send the shopper back to. Absolute URLs. */
  returnUrl: string;
  cancelUrl: string;
  customerEmail: string;
  /** Idempotency key so a retry never double-charges. */
  idempotencyKey: string;
}

export interface PaymentIntentResult {
  provider: PaymentProviderId;
  providerReference: string;
  status: PaymentStatus;
  /** Hosted checkout URL, if the provider uses a redirect flow. */
  redirectUrl?: string;
  /** Raw provider payload for server-side logging (never render this). */
  raw?: unknown;
}

export interface PaymentWebhookEvent {
  id: string;
  provider: PaymentProviderId;
  type: "payment.succeeded" | "payment.failed" | "payment.refunded" | string;
  providerReference: string;
  amount?: PaymentAmount;
  receivedAt: string;
  /** Must be verified before any order state change. */
  signatureVerified: boolean;
}

/** Server-only configuration. These values must never reach the browser. */
export interface PaymentProviderConfig {
  provider: PaymentProviderId;
  merchantId: string;
  storeId: string;
  apiKey: string;
  webhookSecret: string;
  sandbox: boolean;
}
