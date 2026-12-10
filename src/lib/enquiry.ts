/**
 * Enquiry submission adapter.
 *
 * The browser posts to the configured enquiry provider using its documented
 * JSON API. The endpoint can be Web3Forms or another HTTPS receiver that accepts
 * `POST application/json` with the enquiry fields.
 *
 * If no provider variable is configured, the site shows a clear "not connected"
 * notice. It never pretends a message was delivered and it never invents a
 * fallback email address.
 */

import type { EnquiryPayload } from "@/types/order";
import { siteConfig } from "@/data/site";

export type EnquiryOutcome =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "failed"; message: string };

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone?: string;
  message: string;
  consent: boolean;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function getWeb3FormsAccessKey(): string | null {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return key || null;
}

export function getEnquiryEndpoint(): string | null {
  if (getWeb3FormsAccessKey()) return WEB3FORMS_ENDPOINT;

  const raw = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!/^https:\/\//i.test(trimmed) && !/^http:\/\/localhost/i.test(trimmed)) {
    // A non-HTTPS endpoint in production would silently fail; treat it as absent.
    return null;
  }
  return trimmed;
}

export function isEnquiryEndpointConfigured(): boolean {
  return getEnquiryEndpoint() !== null;
}

/** Human-readable notice used by the form when no endpoint is configured. */
export function enquiryFallbackMessage(): string {
  return siteConfig.enquiryFallbackNote;
}

export function buildEnquiryPayload(
  values: EnquiryFormValues,
  items: EnquiryPayload["items"],
  subtotalPence: number | null
): EnquiryPayload {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone?.trim() || undefined,
    message: values.message.trim(),
    items,
    subtotalPence,
    source: process.env.NEXT_PUBLIC_ENQUIRY_SOURCE ?? "feifan2020-storefront-v1",
    submittedAt: new Date().toISOString()
  };
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryOutcome> {
  const endpoint = getEnquiryEndpoint();
  if (!endpoint) {
    return { status: "not-configured" };
  }

  const accessKey = getWeb3FormsAccessKey();
  const body = accessKey
    ? {
        access_key: accessKey,
        subject: "FEIFAN customer enquiry",
        from_name: payload.name,
        email: payload.email,
        replyto: payload.email,
        name: payload.name,
        phone: payload.phone ?? "",
        message: payload.message,
        items: JSON.stringify(payload.items),
        subtotalPence: payload.subtotalPence ?? "Unavailable",
        source: payload.source,
        submittedAt: payload.submittedAt,
        botcheck: ""
      }
    : payload;

  try {
    // Web3Forms requires JSON for a JavaScript fetch request. Form-encoded
    // fetches can be redirected by the provider and then rejected by the
    // browser's CORS rules, even though the form looks valid to the shopper.
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    });

    const result = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!response.ok || (accessKey && result?.success !== true)) {
      return {
        status: "failed",
        message:
          result?.message ??
          `The enquiry service responded with ${response.status}. Please try again later.`
      };
    }

    return { status: "sent" };
  } catch {
    return {
      status: "failed",
      message:
        "We could not reach the enquiry service. Please check your connection and try again - nothing has been sent."
    };
  }
}
