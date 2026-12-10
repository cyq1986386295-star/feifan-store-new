import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck
} from "lucide-react";
import { featuredProducts, productCategories, products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "FEIFAN — Personalised Ceramic Gifts",
    description: siteConfig.shortDescription,
    path: "/"
  }),
  title: { absolute: "FEIFAN — Personalised Ceramic Gifts" }
};

const steps = [
  {
    icon: ShoppingBag,
    title: "Build your basket",
    body: "Add the pieces you are interested in. Everything stays on your device - no account needed."
  },
  {
    icon: ClipboardList,
    title: "Send one enquiry",
    body: "Your basket is attached to the enquiry automatically, so you never re-type what you want."
  },
  {
    icon: MessageSquare,
    title: "We reply with a quote",
    body: "Prices, stock and delivery are confirmed by a person, then you decide whether to go ahead."
  }
];

const promises = [
  {
    icon: ShieldCheck,
    title: "Straightforward pricing",
    body: "Every product is USD 60 per piece, including customisation, production and packaging."
  },
  {
    icon: Truck,
    title: "Worldwide delivery",
    body: "FedEx or UPS delivery is available where the carrier can serve the destination; charges are quoted separately."
  },
  {
    icon: PackageCheck,
    title: "Plain-English policies",
    body: "Shipping, returns, privacy and terms are published in full - no hidden clauses."
  }
];

export default function HomePage() {
  const heroPrimary = products[1];
  const heroSecondary = products[3];
  return (
    <>
      {/* Hero */}
      <section className="border-b border-ink-100 bg-sand-50">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow">Personalised ceramic gifts · Worldwide</p>
            <h1 className="mt-5 max-w-xl text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
              Everyday pieces, chosen properly.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-ink-600">
              {siteConfig.name} creates personalised ceramic gifts from the artwork you provide. Choose
              a shape, send an enquiry, and receive a clear quotation before production begins.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn-primary">
                Shop the collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Ask a question
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
                10 products · USD 60 per piece
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
                Enquiries answered by a person
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="overflow-hidden rounded-2xl border border-ink-100">
                <ProductImage
                  product={heroPrimary}
                  className="aspect-[4/5] w-full"
                  priority
                  sizes="(min-width: 1024px) 40vw, 50vw"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-ink-100">
                <ProductImage
                  product={heroSecondary}
                  className="aspect-[4/5] w-full"
                  priority
                  sizes="(min-width: 1024px) 40vw, 50vw"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="border-b border-ink-100 bg-white">
        <div className="container-page grid gap-8 py-12 sm:grid-cols-3">
          {promises.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-100 text-ink-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-ink-950">{item.title}</h2>
                  <p className="mt-1.5 text-[13px] leading-6 text-ink-500">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">A first look</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Featured pieces</h2>
            <p className="mt-3 max-w-md text-[14px] leading-7 text-ink-600">
              The complete first range: all ten printed keepsakes, shown here before prices and
              photography are signed off.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 underline decoration-sand-400 decoration-2 underline-offset-4 hover:decoration-ink-900"
          >
            View all 10 products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} eager />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-ink-100 bg-white">
        <div className="container-page py-16 lg:py-20">
          <p className="eyebrow">Browse by collection</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Collections</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {productCategories.map((category) => {
              const count = products.filter((product) => product.category === category.id).length;
              return (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-ink-100 bg-sand-50 p-5 transition-colors hover:border-ink-300 hover:bg-sand-100"
                >
                  <div>
                    <p className="font-display text-lg text-ink-950">{category.label}</p>
                    <p className="mt-2 text-[13px] leading-6 text-ink-500">{category.blurb}</p>
                  </div>
                  <p className="mt-6 inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.12em] text-ink-700">
                    {count} {count === 1 ? "item" : "items"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">How ordering works</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              A personalised enquiry, not a checkout.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-ink-600">
              Online card payments are not switched on yet - and we would rather say so than take an
              order we cannot fulfil. Build a basket, send it over, and we will come back with a
              confirmed price and delivery date.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Start an enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="flex items-start gap-5 rounded-2xl border border-ink-100 bg-white p-5 sm:p-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-950 text-sand-50">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-1 font-sans text-base font-semibold text-ink-950">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-ink-500">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Transparency */}
      <section className="border-t border-ink-100 bg-sand-100">
        <div className="container-page py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">Still in progress</p>
              <h2 className="mt-3 text-2xl sm:text-3xl">What is not finalised yet</h2>
              <p className="mt-4 max-w-lg text-[14px] leading-7 text-ink-600">
                This site is the first working version of the FEIFAN storefront. Product photography,
                contact details and payment onboarding will continue to be refined as the business grows.
              </p>
            </div>
            <ul className="grid gap-2.5 text-[13px] text-ink-700 sm:grid-cols-2">
              {[
                "High-resolution artwork submission after contact",
                "Batch-order discounts",
                "Delivery charges quoted per order",
                "Returns address and process",
                "Card payments (ANTOM)"
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-dashed border-ink-300 bg-sand-50 px-3 py-2.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sand-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 lg:py-24">
        <div className="rounded-3xl bg-ink-950 px-6 py-14 text-center sm:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sand-300/80">
            Questions before you enquire
          </p>
          <h2 className="mt-4 text-3xl text-sand-50 sm:text-4xl">
            Tell us what you need. We will do the rest.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-sand-200/80">
            Sizing, materials, delivery dates or a bulk enquiry - send it in one message and your
            basket comes with it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn bg-sand-50 text-ink-950 hover:bg-white">
              Contact us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="btn border border-white/25 text-sand-50 hover:bg-white/10"
            >
              About FEIFAN
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
