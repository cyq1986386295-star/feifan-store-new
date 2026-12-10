"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { Product, ProductCategory, ProductCategoryId } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";

/**
 * Catalogue browser.
 *
 * Client-side so search and price sorting respond without a round trip. The
 * starting collection can still be set from the URL (`/shop?category=photo-gifts`)
 * for links from the home page and from product breadcrumbs.
 *
 * Every product now has a published USD price, so price sorting compares the
 * integer cents value directly.
 */

export type ShopSort = "featured" | "price-asc" | "price-desc" | "name-asc";

const SORT_OPTIONS: { value: ShopSort; label: string }[] = [
  { value: "featured", label: "Featured (catalogue order)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" }
];

type CategoryFilter = ProductCategoryId | "all";

interface ShopBrowserProps {
  products: Product[];
  categories: ProductCategory[];
  initialCategory?: CategoryFilter;
}

function comparePrices(a: Product, b: Product, direction: 1 | -1): number {
  if (a.pricePence === b.pricePence) return a.name.localeCompare(b.name, "en-US");
  return (a.pricePence - b.pricePence) * direction;
}

function sortProducts(list: Product[], sort: ShopSort): Product[] {
  const items = [...list];
  switch (sort) {
    case "price-asc":
      return items.sort((a, b) => comparePrices(a, b, 1));
    case "price-desc":
      return items.sort((a, b) => comparePrices(a, b, -1));
    case "name-asc":
      return items.sort((a, b) => a.name.localeCompare(b.name, "en-GB"));
    default:
      return items;
  }
}

function matchesQuery(product: Product, query: string): boolean {
  if (!query) return true;
  const haystack = `${product.name} ${product.tagline}`.toLowerCase();
  return haystack.includes(query);
}

export function ShopBrowser({ products, categories, initialCategory = "all" }: ShopBrowserProps) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ShopSort>("featured");

  const normalisedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    const byCategory =
      category === "all" ? products : products.filter((product) => product.category === category);
    const byQuery = byCategory.filter((product) => matchesQuery(product, normalisedQuery));
    return sortProducts(byQuery, sort);
  }, [products, category, normalisedQuery, sort]);

  const filtersActive = category !== "all" || normalisedQuery.length > 0 || sort !== "featured";

  function resetFilters() {
    setCategory("all");
    setQuery("");
    setSort("featured");
  }

  return (
    <section aria-labelledby="catalogue-controls" className="mt-8">
      <h2 id="catalogue-controls" className="sr-only">
        Search, filter and sort the catalogue
      </h2>

      <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          {/* Name search */}
          <div className="w-full lg:max-w-sm">
            <label htmlFor="product-search" className="field-label">
              Search by product name
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="e.g. ornament, slate, coaster"
                autoComplete="off"
                className="field pl-10 pr-10"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-500 hover:bg-sand-100 hover:text-ink-900"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Sort */}
          <div className="w-full sm:max-w-[18rem]">
            <label htmlFor="product-sort" className="field-label">
              Sort by
            </label>
            <select
              id="product-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as ShopSort)}
              className="field pr-8"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category filter */}
        <div className="mt-5 border-t border-ink-100 pt-4">
          <p className="field-label">Filter by collection</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by collection">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${
                category === "all"
                  ? "border-ink-950 bg-ink-950 text-sand-50"
                  : "border-ink-200 text-ink-600 hover:border-ink-400"
              }`}
            >
              All products <span className="opacity-60">({products.length})</span>
            </button>
            {categories.map((item) => {
              const count = products.filter((product) => product.category === item.id).length;
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${
                    active
                      ? "border-ink-950 bg-ink-950 text-sand-50"
                      : "border-ink-200 text-ink-600 hover:border-ink-400"
                  }`}
                >
                  {item.label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Result summary */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-[12px] uppercase tracking-[0.14em] text-ink-400">
          Showing {results.length} of {products.length}{" "}
          {products.length === 1 ? "product" : "products"}
          {normalisedQuery ? ` matching “${query.trim()}”` : ""}
        </p>
        {filtersActive ? (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[12px] font-medium text-ink-600 underline decoration-sand-400 decoration-2 underline-offset-4 hover:text-ink-950"
          >
            Clear search, filter and sort
          </button>
        ) : null}
      </div>

      {results.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-ink-300 p-12 text-center">
          <p className="font-display text-xl text-ink-900">No products match that search</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink-500">
            Check the spelling, try a shorter word, or clear the filters to see the full collection.
          </p>
          <button type="button" onClick={resetFilters} className="btn-secondary mt-6">
            Show all ten products
          </button>
        </div>
      )}

      <p className="mt-8 text-[12px] leading-5 text-ink-400">
        Looking for something else?{" "}
        <Link href="/contact" className="underline decoration-sand-400 decoration-2 underline-offset-4 hover:text-ink-800">
          Ask us about a custom print
        </Link>
        .
      </p>
    </section>
  );
}

export default ShopBrowser;
