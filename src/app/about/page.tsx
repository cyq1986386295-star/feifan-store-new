import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, PackageCheck, Ruler, Sun } from "lucide-react";
import { siteConfig, pendingDecisions } from "@/data/site";
import { products } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "FEIFAN creates personalised ceramic gifts from customer artwork. Choose a shape, contact us, and confirm the quotation before production begins.",
  path: "/about"
});

const principles = [
  {
    icon: Ruler,
    title: "Chosen for use, not for photography",
    body: "Every piece has to earn its place by how it behaves after a month of ordinary use: how it washes, how it packs, how it sits on a desk."
  },
  {
    icon: PackageCheck,
    title: "Short catalogue, clear reasons",
    body: "Ten products is intentional. A longer list would mean stocking things we cannot explain properly."
  },
  {
    icon: Sun,
    title: "Nothing hidden in the small print",
    body: "Delivery, returns and pricing are stated plainly. If a figure is not confirmed yet, it says so instead of guessing."
  }
];

export default function AboutPage() {
  return (
    <div className="container-page py-12 lg:py-16">
      <header className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow">About {siteConfig.name}</p>
          <h1 className="mt-3 text-3xl leading-tight text-balance sm:text-4xl lg:text-5xl">
            A small catalogue, built around everyday use.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink-600">
            {siteConfig.name} brings together a focused collection of personalisable ceramic keepsakes.
            Choose a shape, send an enquiry, and provide high-resolution artwork after we have connected
            with you.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-ink-600">
            Each product is USD 60 per piece, including customisation, production and packaging. Delivery
            charges are quoted separately, and batch orders can be discussed directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              See the collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Ask us anything
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="overflow-hidden rounded-2xl border border-ink-100">
            <ProductImage product={products[4]} className="aspect-[3/4] w-full" />
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-ink-100">
            <ProductImage product={products[6]} className="aspect-[3/4] w-full" />
          </div>
        </div>
      </header>

      <section className="mt-16 border-t border-ink-100 pt-12">
        <p className="eyebrow">How we work</p>
        <h2 className="mt-3 text-2xl sm:text-3xl">Three rules we hold to</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-ink-100 bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sand-100 text-ink-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-sans text-base font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-ink-500">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl sm:text-3xl">Simple pricing, clear production</h2>
          <p className="mt-4 text-[14.5px] leading-7 text-ink-600">
            Every product is listed at USD 60 per piece. That price includes the ceramic product,
            customisation, production and packaging; delivery charges are calculated separately.
          </p>
          <p className="mt-4 text-[14.5px] leading-7 text-ink-600">
            Add the shapes you want to your basket, then send one enquiry. We confirm availability,
            delivery charges and the next steps before production begins.
          </p>
        </div>

        <div className="rounded-2xl border border-dashed border-ink-300 bg-white p-6">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-ink-400" aria-hidden="true" />
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-ink-600">
              Being finalised
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-[13px] leading-6 text-ink-600">
            {pendingDecisions.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[12px] leading-5 text-ink-400">
            These are tracked openly rather than filled with placeholder text.
          </p>
        </div>
      </section>

      <section className="mt-16 rounded-3xl bg-ink-950 px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl text-sand-50 sm:text-3xl">Questions about a piece?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-sand-200/80">
          Send it over with your basket attached and we will answer with specifics, not marketing copy.
        </p>
        <Link href="/contact" className="btn mt-7 bg-sand-50 text-ink-950 hover:bg-white">
          Send an enquiry
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
