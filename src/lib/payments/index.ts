/**
 * Payment layer - DELIBERATELY UNIMPLEMENTED IN V1.
 *
 * This module defines the seam only. It must not be wired into any UI until the
 * ANTOM merchant account, KYC and webhook verification are approved (see
 * docs/ANTOM-INTEGRATION.md).
 *
 * Rules for whoever implements this next:
 *  1. Money is integer pence everywhere. No floats, no parsing money in the client.
 *  2. Create the PaymentIntent on the server (route handler), never in a client
 *     component, and never with a NEXT_PUBLIC_ secret.
 *  3. Treat the webhook as the only source of truth for "paid".
 *  4. Recalculate totals on the server from product data - never trust the basket.
 */

import type {
  PaymentIntentRequest,
  PaymentIntentResult,
  PaymentProviderConfig,
  PaymentProviderId
} from "@/types/payment";

export class PaymentsNotConfiguredError extends Error {
  constructor(message = "Payments are not enabled in this version of the store.") {
    super(message);
    this.name = "PaymentsNotConfiguredError";
  }
}

export interface PaymentProvider {
  id: PaymentProviderId;
  /** Server-side only. */
  createIntent(request: PaymentIntentRequest): Promise<PaymentIntentResult>;
}

/**
 * V1 has no provider. The flag exists so a future release can gate the checkout
 * without touching component code.
 */
export const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

export function getPaymentProvider(_config: PaymentProviderConfig): PaymentProvider {
  throw new PaymentsNotConfiguredError(
    "No payment provider is installed. This build of FEIFAN only supports enquiries - see docs/ANTOM-INTEGRATION.md."
  );
}

export async function createPaymentIntent(
  _request: PaymentIntentRequest
): Promise<PaymentIntentResult> {
  throw new PaymentsNotConfiguredError();
}

export function isPaymentsEnabled(): boolean {
  return paymentsEnabled;
}
