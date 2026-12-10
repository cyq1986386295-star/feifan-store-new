import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { products } from "@/data/products";

// Next does not support a `metadata` export from not-found.tsx; the 404 is
// excluded from indexing via the response status code instead.

export default function NotFound() {
  return (
    <div className="container-page py-20 lg:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">This page has moved on</h1>
        <p className="mt-4 text-[15px] leading-7 text-ink-600">
          The link may be out of date, or the product may no longer be part of the collection. The
          basket is untouched - nothing has been lost.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Browse the collection
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Report a broken link
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-3xl">
        <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          Popular pieces
        </p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {products.slice(0, 6).map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="flex items-center justify-between rounded-xl border border-ink-100 bg-white px-4 py-3 text-[13.5px] text-ink-800 transition-colors hover:border-ink-300"
              >
                {product.name}
                <ArrowRight className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
