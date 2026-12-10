import type { Metadata } from "next";
import Link from "next/link";
import { CartView } from "@/components/cart/CartView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Your basket",
    description:
      "Review the FEIFAN pieces you are interested in, adjust quantities, and send them as a single enquiry.",
    path: "/cart"
  }),
  robots: { index: false, follow: true }
};

export default function CartPage() {
  return (
    <div className="container-page py-12 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-[12px] text-ink-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-800">Basket</li>
        </ol>
      </nav>

      <header className="mt-6">
        <p className="eyebrow">Enquiry basket</p>
        <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">Your basket</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-ink-600">
          Adjust quantities or remove items, then send the basket as an enquiry. We reply with a firm
          price, stock status and delivery date - nothing is charged online.
        </p>
      </header>

      <CartView />
    </div>
  );
}
