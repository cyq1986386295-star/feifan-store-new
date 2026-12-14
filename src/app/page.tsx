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

          <div className="relative isolate min-h-[360px] overflow-hidden rounded-[2rem] border border-ink-200 bg-ink-950 p-6 shadow-[0_24px_70px_-32px_rgba(30,27,24,0.65)] sm:min-h-[430px] sm:p-8">
            <div
              className="absolute inset-0 -z-10 opacity-80"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 18% 18%, rgba(236, 211, 174, 0.9), transparent 28%), radial-gradient(circle at 84% 22%, rgba(151, 177, 161, 0.85), transparent 27%), linear-gradient(140deg, #25231f 0%, #51483d 48%, #8a9b8d 100%)"
              }}
            />
            <div
              className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/30 bg-white/10 blur-[1px] sm:h-80 sm:w-80"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-sand-100/30 bg-sand-100/10 sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            <div className="relative flex h-full min-h-[308px] flex-col justify-between sm:min-h-[366px]">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-sand-50/80">
                <span>From your artwork</span>
                <span className="rounded-full border border-sand-50/40 px-3 py-1">Made for you</span>
              </div>

              <div className="relative mx-auto flex w-full max-w-[360px] flex-1 items-center justify-center py-8">
                <div className="absolute h-40 w-40 rounded-full border border-sand-50/60 bg-sand-50/20 shadow-[0_12px_50px_rgba(255,255,255,0.14)] sm:h-52 sm:w-52" />
                <div className="absolute h-32 w-32 rotate-6 rounded-[2.5rem] border border-white/65 bg-white/30 shadow-[0_18px_40px_rgba(20,18,15,0.22)] sm:h-44 sm:w-44" />
                <div className="absolute h-24 w-24 -rotate-12 rounded-[2rem] border border-sand-50/80 bg-sand-50/55 sm:h-32 sm:w-32" />
                <div className="relative z-10 flex h-20 w-20 -rotate-6 items-center justify-center rounded-[1.5rem] border border-ink-200/70 bg-sand-50 text-center text-[10px] font-semibold uppercase leading-4 tracking-[0.12em] text-ink-800 shadow-[0_16px_30px_rgba(20,18,15,0.3)] sm:h-28 sm:w-28 sm:text-[11px]">
                  Your<br />
                  design
                </div>
                <span className="absolute bottom-3 left-1/2 h-16 w-px -translate-x-1/2 bg-sand-50/70" aria-hidden="true" />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-sand-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-800">
                  Ceramic, personalised
                </span>
              </div>

              <div className="max-w-xs">
                <p className="font-display text-2xl leading-tight text-sand-50 sm:text-3xl">Your image, made tangible.</p>
                <p className="mt-2 text-xs leading-5 text-sand-50/75">Share your artwork with FEIFAN and we turn the idea into a made-to-order ceramic gift.</p>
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
              The complete first range: ten personalised ceramic keepsakes, each listed at USD 60 per
              piece before delivery.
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
            <ProductCard key={product.slug} product={product} />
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
              Online payments are not currently available. Submit an enquiry to receive a written quote.
              Build a basket, send it over, and we will confirm delivery availability and shipping charges.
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

      <section className="border-t border-ink-100 bg-sand-100">
        <div className="container-page py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">Enquiry first</p>
              <h2 className="mt-3 text-2xl sm:text-3xl">Clear steps before production</h2>
              <p className="mt-4 max-w-lg text-[14px] leading-7 text-ink-600">
                Online payments are not currently available. Submit an enquiry to receive a written quote.
                We confirm the destination, shipping and artwork before production begins.
              </p>
            </div>
            <ul className="grid gap-2.5 text-[13px] text-ink-700 sm:grid-cols-2">
              {[
                "USD 60 per item",
                "Personalisation and packaging included",
                "Shipping quoted separately",
                "FedEx or UPS where available"
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-ink-200 bg-sand-50 px-3 py-2.5"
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
