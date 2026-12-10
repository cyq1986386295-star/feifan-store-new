import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Info, RotateCcw, Truck } from "lucide-react";
import { getCategoryLabel, getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { ProductImage } from "@/components/ProductImage";
import { ProductPurchasePanel } from "@/components/ProductPurchasePanel";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildMetadata, buildProductJsonLd } from "@/lib/seo";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return buildMetadata({
      title: "Product not found",
      description: "This product is not part of the current FEIFAN collection.",
      path: `/products/${params.slug}`,
      noIndex: true
    });
  }

  return buildMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}`,
    type: "article"
  });
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 3);
  const categoryLabel = getCategoryLabel(product.category);

  return (
    <div className="container-page py-10 lg:py-14">
      <JsonLd id={`ld-product-${product.slug}`} data={buildProductJsonLd(product)} />
      <JsonLd
        id={`ld-breadcrumb-${product.slug}`}
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: categoryLabel, path: `/shop?category=${product.category}` },
          { name: product.name, path: `/products/${product.slug}` }
        ])}
      />

      <nav aria-label="Breadcrumb" className="text-[12px] text-ink-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:text-ink-900">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/shop?category=${product.category}`} className="hover:text-ink-900">
              {categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-800">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-ink-100">
            <ProductImage product={product} className="aspect-square w-full" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {(product.images.length > 0 ? product.images : ["", "", ""]).map((image, index) =>
              image ? (
                <div key={image} className="relative aspect-square overflow-hidden rounded-xl border border-ink-100">
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 12vw, 30vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  key={`pending-${index}`}
                  className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-ink-200 bg-white text-center"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                    {index === 0 ? "Front" : index === 1 ? "Detail" : "In use"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.1em] text-ink-300">
                    Pending
                  </span>
                </div>
              )
            )}
          </div>
          <p className="mt-3 text-[12px] leading-5 text-ink-400">
            Product photography is still being produced. The tile above is a labelled placeholder, not
            the item itself.
          </p>
        </div>

        {/* Buy box */}
        <div>
          <p className="eyebrow">{categoryLabel}</p>
          <h1 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            {product.name}
          </h1>
          <p className="mt-3 text-[15px] leading-7 text-ink-600">{product.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-50 px-3 py-1 font-medium text-sage-700">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
              Available to enquire
            </span>
            <span className="text-ink-400">SKU {product.sku}</span>
          </div>

          <ProductPurchasePanel product={product} />

          {/* Features */}
          <div className="mt-8">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-ink-600">
              What matters
            </h2>
            <ul className="mt-3 space-y-2.5">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[14px] leading-6 text-ink-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Service notes */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <Truck className="h-4 w-4 text-ink-500" aria-hidden="true" />
              <p className="mt-2 text-[12px] font-semibold text-ink-900">Worldwide delivery</p>
              <p className="mt-1 text-[12px] leading-5 text-ink-500">
                {siteConfig.deliveryEstimate ?? "Timing confirmed in your quote."}
              </p>
            </div>
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <RotateCcw className="h-4 w-4 text-ink-500" aria-hidden="true" />
              <p className="mt-2 text-[12px] font-semibold text-ink-900">
                {siteConfig.returnsWindowDays}-day returns
              </p>
              <p className="mt-1 text-[12px] leading-5 text-ink-500">
                Unused items, original packaging.
              </p>
            </div>
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <Info className="h-4 w-4 text-ink-500" aria-hidden="true" />
                <p className="mt-2 text-[12px] font-semibold text-ink-900">USD 60 per piece</p>
              <p className="mt-1 text-[12px] leading-5 text-ink-500">
                Includes product, customisation, production and packaging. Delivery is calculated separately.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-16 grid gap-10 border-t border-ink-100 pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <section>
          <h2 className="text-2xl">About this piece</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-7 text-ink-700">
            {product.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {product.draftContent && (
            <p className="mt-6 flex gap-2 rounded-xl border border-dashed border-ink-300 bg-white px-4 py-3 text-[12px] leading-5 text-ink-500">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              This description is working draft copy. Final product details are approved by the brand
              owner before the item goes on sale.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl">Specifications</h2>
          <dl className="mt-4 divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white">
            {product.specifications.map((spec) => (
              <div key={spec.label} className="flex items-start justify-between gap-4 px-5 py-3.5">
                <dt className="text-[13px] text-ink-500">{spec.label}</dt>
                <dd className="text-right text-[13px] font-medium text-ink-900">
                  {spec.value === "To be confirmed" ? (
                    <span className="tbc">To be confirmed</span>
                  ) : (
                    spec.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] leading-5 text-ink-400">
            Fields marked &ldquo;to be confirmed&rdquo; are awaiting the supplier data sheet. Ask us and we
            will send the current sheet.
          </p>
        </section>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-ink-100 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl">You might also consider</h2>
            <Link href="/shop" className="text-sm text-ink-700 underline underline-offset-4">
              All products
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
