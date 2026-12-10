"use client";

import Link from "next/link";
import { ArrowRight, Info, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ProductImage } from "@/components/ProductImage";
import { formatPence } from "@/lib/format";

export function CartView() {
  const {
    lines,
    subtotalPence,
    itemCount,
    hydrated,
    setQuantity,
    removeItem,
    clearCart,
    unavailableEntries,
    removeUnavailable
  } = useCart();

  if (!hydrated) {
    return (
      <div className="mt-10 rounded-2xl border border-ink-100 bg-white p-10 text-center">
        <p className="text-sm text-ink-500">Loading your basket…</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-dashed border-ink-200 bg-white p-12 text-center">
        <ShoppingBag className="mx-auto h-9 w-9 text-ink-300" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl text-ink-950">Your basket is empty</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink-500">
          Add the pieces you are interested in, then send them as one enquiry. Prices are confirmed
          in writing before anything is ordered.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Browse the collection
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Ask a question
          </Link>
        </div>
        {unavailableEntries.length > 0 && (
          <p className="mt-6 text-[12px] text-ink-400">
            {unavailableEntries.length} saved item(s) are no longer published.{" "}
            <button type="button" onClick={removeUnavailable} className="underline underline-offset-2">
              Remove them
            </button>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
      <div>
        <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-ink-100 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400 sm:grid">
          <span>Item</span>
          <span className="w-32 text-center">Quantity</span>
          <span className="w-24 text-right">Line total</span>
          <span className="w-8" />
        </div>

        <ul className="divide-y divide-ink-100">
          {lines.map((line) => (
            <li key={line.slug} className="grid gap-4 py-5 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center">
              <div className="flex gap-4">
                <Link
                  href={`/products/${line.slug}`}
                  className="block h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-ink-100"
                >
                  <ProductImage product={line.product} className="h-full w-full" showCaption={false} />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={`/products/${line.slug}`}
                    className="text-[14px] font-medium leading-6 text-ink-950 hover:underline hover:underline-offset-4"
                  >
                    {line.product.name}
                  </Link>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-ink-400">
                    {line.product.sku}
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-ink-600">
                    {formatPence(line.unitPricePence)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(line.slug)}
                    className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-ink-400 hover:text-ink-800 sm:hidden"
                    aria-label={`Remove ${line.product.name}`}
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>

              <div className="sm:w-32 sm:text-center">
                <QuantityStepper
                  value={line.quantity}
                  onChange={(next) => setQuantity(line.slug, next)}
                  itemLabel={line.product.name}
                  size="sm"
                />
              </div>

              <div className="text-[13.5px] font-medium text-ink-900 sm:w-24 sm:text-right">
                {formatPence(line.lineTotalPence)}
              </div>

              <div className="hidden sm:block sm:w-8 sm:text-right">
                <button
                  type="button"
                  onClick={() => removeItem(line.slug)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 hover:bg-ink-50 hover:text-ink-900"
                  aria-label={`Remove ${line.product.name}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {unavailableEntries.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-ink-300 bg-white px-4 py-3 text-[12px] text-ink-500">
            <span>
              {unavailableEntries.length} item(s) in this basket are no longer published and have been
              left out of the totals.
            </span>
            <button
              type="button"
              onClick={removeUnavailable}
              className="font-medium text-ink-800 underline underline-offset-2"
            >
              Remove them
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-100 pt-5">
          <Link href="/shop" className="text-[13px] text-ink-600 underline underline-offset-4 hover:text-ink-950">
            Continue shopping
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 hover:text-ink-900"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear basket
          </button>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="card p-6">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-ink-600">
            Order summary
          </h2>

          <dl className="mt-5 space-y-3 text-[13.5px]">
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Items</dt>
              <dd className="text-ink-800">{itemCount}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Subtotal</dt>
              <dd className="font-medium text-ink-950">{formatPence(subtotalPence)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Delivery</dt>
              <dd className="text-ink-600">Quoted</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Taxes</dt>
              <dd className="text-ink-600">Destination taxes by customer</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4">
            <span className="text-sm font-semibold text-ink-900">
              {subtotalPence === null ? "Total" : "Subtotal"}
            </span>
            <span className="text-lg font-semibold text-ink-950">{formatPence(subtotalPence)}</span>
          </div>

          <Link href="/contact#enquiry" className="btn-primary mt-6 w-full">
            Send enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <p className="mt-3 text-center text-[11px] leading-5 text-ink-400">
            No card details are collected. Your basket is attached to the enquiry automatically.
          </p>
        </div>

        <div className="mt-4 flex gap-2.5 rounded-xl border border-sand-200 bg-sand-100 px-4 py-3 text-[11.5px] leading-5 text-ink-600">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <p>
            {subtotalPence === null
              ? "Some items are priced on request, so a subtotal cannot be shown. We confirm all prices in your written quote."
              : "This is the product subtotal. Delivery charges and destination taxes are confirmed separately."}
          </p>
        </div>
      </aside>
    </div>
  );
}

export default CartView;
