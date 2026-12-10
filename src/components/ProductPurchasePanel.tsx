"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { formatPence, isPriceAvailable } from "@/lib/format";

interface ProductPurchasePanelProps {
  product: Product;
}

/**
 * Basket controls for the product page. V1 has no checkout: everything funnels to
 * the enquiry form, where the basket is attached automatically.
 */
export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const priced = isPriceAvailable(product.pricePence);

  function handleAdd() {
    if (!priced) return;
    addItem(product.slug, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="mt-8 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
            {priced ? "Price" : "Pricing"}
          </p>
          <p className={`mt-1 text-2xl ${priced ? "text-ink-950" : "text-ink-800"}`}>
            {formatPence(product.pricePence)}
          </p>
          <p className="mt-1 text-[12px] text-ink-500">
            {priced
              ? "Inclusive of VAT where applicable. Delivery calculated at quote."
              : "We confirm the current price and delivery in writing before anything is ordered."}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
            Quantity
          </span>
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            itemLabel={product.name}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {priced ? (
          <button type="button" onClick={handleAdd} className="btn-primary flex-1">
            {added ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            )}
            <span aria-live="polite">{added ? "Added to basket" : "Add to basket"}</span>
          </button>
        ) : (
          <Link href="/contact#enquiry" className="btn-primary flex-1">
            Enquire for pricing
          </Link>
        )}
        <Link href="/cart" className="btn-secondary flex-1">
          Go to basket
        </Link>
      </div>

      <p className="text-[12px] leading-6 text-ink-500">
        Your basket is stored on this device only. Sending an enquiry attaches it automatically -
        no payment is taken online in this version.
      </p>
    </div>
  );
}

export default ProductPurchasePanel;
