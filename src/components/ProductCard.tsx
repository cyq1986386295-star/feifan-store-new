import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/product";
import { getCategoryLabel } from "@/data/products";
import { formatPence, isPriceAvailable } from "@/lib/format";
import { ProductImage } from "@/components/ProductImage";
import { AddToCartButton } from "@/components/AddToCartButton";

interface ProductCardProps {
  product: Product;
  /** Above-the-fold cards skip lazy loading of the placeholder SVG container. */
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const priced = isPriceAvailable(product.pricePence);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-shadow duration-300 hover:shadow-card">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden"
        aria-label={`View ${product.name}`}
      >
        <ProductImage
          product={product}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          priority={eager}
          sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700">
          {getCategoryLabel(product.category)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-base leading-snug text-ink-950 sm:text-lg">
          <Link href={`/products/${product.slug}`} className="hover:underline hover:decoration-sand-400 hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-ink-500">{product.tagline}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className={`price-tag ${priced ? "" : "text-ink-600"}`}>{formatPence(product.pricePence)}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-ink-400">
                {priced ? "Incl. VAT where applicable" : "Quoted per order"}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-900">
              Details
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
          {priced ? (
            <AddToCartButton
              slug={product.slug}
              label="Add to basket"
              className="mt-4 w-full"
              icon="bag"
            />
          ) : (
            <Link href={`/products/${product.slug}`} className="btn-secondary mt-4 w-full">
              Enquire for pricing
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
