"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Copy, Loader2, Send, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ProductImage } from "@/components/ProductImage";
import { formatPence } from "@/lib/format";
import {
  buildEnquiryPayload,
  enquiryFallbackMessage,
  isEnquiryEndpointConfigured,
  submitEnquiry,
  type EnquiryOutcome
} from "@/lib/enquiry";
import type { EnquiryPayload } from "@/types/order";

/**
 * Enquiry form.
 *
 * The basket is attached automatically - the shopper never re-types what they
 * want. Delivery is handled by `NEXT_PUBLIC_ENQUIRY_ENDPOINT`; when that is not
 * configured the form says so plainly and offers a copyable summary instead of
 * pretending a message was sent. No fallback email address is invented anywhere.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  consent: false
};

function composeMessage(
  lines: { product: { name: string; sku: string }; quantity: number; unitPricePence: number | null }[],
  subtotalPence: number | null
): string {
  if (lines.length === 0) {
    return "Hello, I would like to ask about the FEIFAN collection.\n\n";
  }
  const items = lines
    .map(
      (line) =>
        `- ${line.quantity} x ${line.product.name} (${line.product.sku}) - ${formatPence(
          line.unitPricePence
        )}`
    )
    .join("\n");

  return [
    "Hello, I would like a quote for the following:",
    "",
    items,
    "",
    `Basket subtotal: ${formatPence(subtotalPence)}`,
    "",
    "Delivery postcode: ",
    "Preferred delivery date: ",
    ""
  ].join("\n");
}

export function EnquiryForm() {
  const { lines, subtotalPence, setQuantity, removeItem, clearCart, hydrated } = useCart();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "blocked" | "error">(
    "idle"
  );
  const [outcome, setOutcome] = useState<EnquiryOutcome | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastPayload, setLastPayload] = useState<EnquiryPayload | null>(null);
  const messageEdited = useRef(false);
  const endpointConfigured = isEnquiryEndpointConfigured();

  const template = useMemo(() => composeMessage(lines, subtotalPence), [lines, subtotalPence]);

  // Keep the message in sync with the basket until the shopper edits it.
  useEffect(() => {
    if (messageEdited.current) return;
    setForm((current) => ({ ...current, message: template }));
  }, [template]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (key === "message") messageEdited.current = true;
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please add a little more detail (10+ characters).";
    if (!form.consent) next.consent = "Please confirm we may reply to your enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const payload = buildEnquiryPayload(
      { ...form, phone: form.phone },
      lines.map((line) => ({
        productSlug: line.slug,
        name: line.product.name,
        quantity: line.quantity,
        unitPricePence: line.unitPricePence
      })),
      subtotalPence
    );

    setLastPayload(payload);
    setStatus("submitting");

    const result = await submitEnquiry(payload);
    setOutcome(result);

    if (result.status === "sent") {
      setStatus("done");
      setForm(EMPTY_FORM);
      messageEdited.current = false;
      clearCart();
      return;
    }
    if (result.status === "not-configured") {
      setStatus("blocked");
      return;
    }
    setStatus("error");
  }

  function copySummary() {
    const text = lastPayload
      ? [
          `Name: ${lastPayload.name}`,
          `Email: ${lastPayload.email}`,
          lastPayload.phone ? `Phone: ${lastPayload.phone}` : null,
          "",
          lastPayload.message,
          "",
          lastPayload.items.map((item) => `${item.quantity} x ${item.name}`).join("\n"),
          `Subtotal: ${formatPence(lastPayload.subtotalPence)}`
        ]
          .filter((line) => line !== null)
          .join("\n")
      : form.message;

    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setCopied(false));
  }

  if (status === "done") {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-sage-600" aria-hidden="true" />
        <h2 className="mt-4 text-2xl">Enquiry sent</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-600">
          Thank you - your enquiry and its basket details are with our team. You will get a reply at
          the email address you gave, with a firm price and delivery date.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Continue browsing
          </Link>
          <button type="button" className="btn-secondary" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <form onSubmit={handleSubmit} className="card p-6 sm:p-8" noValidate>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl">Enquire about your basket</h2>
            <p className="mt-2 text-[13px] leading-6 text-ink-500">
              Every enquiry is read by a person. We reply with a confirmed price, stock status and
              delivery window.
            </p>
          </div>
        </div>

        {!endpointConfigured && (
          <div className="mt-6 flex gap-3 rounded-xl border border-sand-300 bg-sand-100 px-4 py-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-sand-700" aria-hidden="true" />
            <div className="text-[12px] leading-5 text-ink-700">
              <p className="font-semibold text-ink-900">
                Enquiry delivery is not connected on this build.
              </p>
              <p className="mt-1">{enquiryFallbackMessage()}</p>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="field-label">
              Full name <span aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              className="field"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "err-name" : undefined}
              required
            />
            {errors.name && (
              <p id="err-name" className="mt-1 text-[12px] text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-email" className="field-label">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              className="field"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              required
            />
            {errors.email && (
              <p id="err-email" className="mt-1 text-[12px] text-red-700">
                {errors.email}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="enquiry-phone" className="field-label">
              Phone <span className="font-normal normal-case tracking-normal text-ink-400">(optional)</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="field"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="enquiry-message" className="field-label">
              Your enquiry <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={10}
              className="field resize-y font-mono text-[12.5px] leading-6"
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "err-message" : "hint-message"}
            />
            <p id="hint-message" className="mt-1 text-[11px] text-ink-400">
              Your basket is included automatically - edit the note to add a postcode or a deadline.
            </p>
            {errors.message && (
              <p id="err-message" className="mt-1 text-[12px] text-red-700">
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <label className="mt-5 flex items-start gap-3 text-[12.5px] leading-6 text-ink-600">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-ink-300 text-ink-950 focus:ring-ink-900"
            checked={form.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
          />
          <span>
            I agree that FEIFAN may use these details to reply to my enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-[12px] text-red-700">{errors.consent}</p>}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary" disabled={status === "submitting"}>
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            {status === "submitting" ? "Sending…" : "Send enquiry"}
          </button>
          <p className="text-[11px] text-ink-400">
            No payment details are collected on this form.
          </p>
        </div>

        {status === "blocked" && (
          <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink-900">
              <AlertTriangle className="h-4 w-4 text-sand-700" aria-hidden="true" />
              Nothing has been sent
            </p>
            <p className="mt-2 text-[12.5px] leading-6 text-ink-600">{enquiryFallbackMessage()}</p>
            <p className="mt-2 text-[12.5px] leading-6 text-ink-600">
              You can copy your completed enquiry below and keep it ready to send once our contact
              details are published.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={copySummary} className="btn-secondary btn-sm">
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {copied ? "Copied" : "Copy enquiry details"}
              </button>
              <Link href="/contact" className="btn-ghost btn-sm">
                Contact page
              </Link>
            </div>
          </div>
        )}

        {status === "error" && outcome?.status === "failed" && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-[12.5px] leading-6 text-red-800">
            <p className="font-semibold">We could not send your enquiry.</p>
            <p className="mt-1">{outcome.message}</p>
            <button type="button" onClick={copySummary} className="btn-secondary btn-sm mt-3">
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy enquiry details
            </button>
          </div>
        )}
      </form>

      {/* Basket summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-ink-600">
              Attached basket
            </h3>
            {hydrated && lines.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex items-center gap-1 text-[11px] text-ink-400 hover:text-ink-700"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>

          {!hydrated ? (
            <p className="mt-4 text-[12px] text-ink-400">Loading basket…</p>
          ) : lines.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-ink-200 p-4 text-center">
              <p className="text-[12.5px] leading-6 text-ink-500">
                No items attached. You can still send a general enquiry - or{" "}
                <Link href="/shop" className="underline underline-offset-2">
                  browse the collection
                </Link>{" "}
                first.
              </p>
            </div>
          ) : (
            <>
              <ul className="mt-4 space-y-4">
                {lines.map((line) => (
                  <li key={line.slug} className="flex gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-ink-100">
                      <ProductImage
                        product={line.product}
                        className="h-full w-full"
                        showCaption={false}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-ink-900">
                        {line.product.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-400">{formatPence(line.unitPricePence)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <QuantityStepper
                          value={line.quantity}
                          onChange={(next) => setQuantity(line.slug, next)}
                          itemLabel={line.product.name}
                          size="sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(line.slug)}
                          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] text-ink-400 hover:bg-ink-50 hover:text-ink-700"
                          aria-label={`Remove ${line.product.name} from basket`}
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 text-sm">
                <span className="text-ink-500">Subtotal</span>
                <span className="font-semibold text-ink-950">{formatPence(subtotalPence)}</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-ink-400">
                Delivery charges and destination taxes are confirmed in your written quote.
              </p>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

export default EnquiryForm;
