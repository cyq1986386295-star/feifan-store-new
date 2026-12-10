import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { productCategories, products } from "@/data/products";
import type { ProductCategoryId } from "@/types/product";
import { ShopBrowser } from "@/components/ShopBrowser";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Shop all products",
  description:
    "Browse the full FEIFAN collection of personalised ceramic gifts. Every shape is USD 60 per piece, with delivery quoted separately.",
  path: "/shop"
});

interface ShopPageProps {
  searchParams?: { category?: string };
}

function isCategoryId(value: string | undefined): value is ProductCategoryId {
  return Boolean(value) && productCategories.some((category) => category.id === value);
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  const requested = searchParams?.category;
  const activeCategory = isCategoryId(requested) ? requested : null;
  const activeLabel = activeCategory
    ? productCategories.find((category) => category.id === activeCategory)?.label
    : null;

  return (
    <div className="container-page py-12 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-[12px] text-ink-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className={activeLabel ? undefined : "text-ink-800"}>
            {activeLabel ? (
              <Link href="/shop" className="hover:text-ink-900">
                Shop
              </Link>
            ) : (
              "Shop"
            )}
          </li>
          {activeLabel ? (
            <>
              <li aria-hidden="true">/</li>
              <li className="text-ink-800">{activeLabel}</li>
            </>
          ) : null}
        </ol>
      </nav>

      <header className="mt-6 max-w-2xl">
        <p className="eyebrow">{activeLabel ?? "The collection"}</p>
        <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">
          {activeLabel ?? "All ten pieces"}
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-ink-600">
          {activeCategory
            ? productCategories.find((category) => category.id === activeCategory)?.blurb
            : "Photographs printed onto ceramic, glass and slate. Ten keepsakes - search by name, filter by collection, or sort by price once prices are published."}
        </p>
      </header>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-sand-200 bg-sand-100 px-4 py-3 text-[13px] leading-6 text-ink-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Prices are shown on request.</strong> Our supplier
          Every product is USD 60 per piece, including customisation, production and packaging. Delivery
          charges are quoted separately. Add what you like to the basket and send one enquiry.
        </p>
      </div>

      <ShopBrowser
        products={products}
        categories={productCategories}
        initialCategory={activeCategory ?? "all"}
      />

      <section className="mt-16 rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl text-ink-950">Not sure which one?</h2>
            <p className="mt-1.5 text-sm text-ink-500">
              Send us the photograph and the occasion and we will point you at the right piece.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Ask us
          </Link>
        </div>
      </section>
    </div>
  );
}
