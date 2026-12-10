import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerPolicyLinks, hasContactEmail, primaryContactEmail, siteConfig } from "@/data/site";
import { productCategories } from "@/data/products";
import { Tbc } from "@/components/Tbc";

export function Footer() {
  const email = primaryContactEmail();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-950 text-sand-100">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-display text-xl tracking-[0.16em] text-sand-50">{siteConfig.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-sand-200/80">
            Personalised ceramic gifts made from your artwork. USD 60 per piece, with delivery quoted separately.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-sand-200/50">
            Worldwide enquiries
          </p>
        </div>

        <nav aria-label="Shop" className="text-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-sand-200/50">Shop</p>
          <ul className="space-y-2.5">
            <li>
              <Link href="/shop" className="text-sand-100/85 hover:text-white">
                All products
              </Link>
            </li>
            {productCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/shop?category=${category.id}`}
                  className="text-sand-100/85 hover:text-white"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information" className="text-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-sand-200/50">
            Information
          </p>
          <ul className="space-y-2.5">
            <li>
              <Link href="/about" className="text-sand-100/85 hover:text-white">
                About FEIFAN
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sand-100/85 hover:text-white">
                Contact & enquiries
              </Link>
            </li>
            {footerPolicyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sand-100/85 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-sand-200/50">
            Get in touch
          </p>
          <ul className="space-y-3 text-sand-100/85">
            <li className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-[0.14em] text-sand-200/45">
                Email
              </span>
              {hasContactEmail() && email ? (
                <a href={`mailto:${email}`} className="hover:text-white">
                  {email}
                </a>
              ) : (
                <Tbc />
              )}
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-[0.14em] text-sand-200/45">
                Phone
              </span>
              {siteConfig.phone ? (
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              ) : (
                <Tbc />
              )}
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-[0.14em] text-sand-200/45">
                Address
              </span>
              {siteConfig.address.line1 ? (
                <address className="not-italic leading-6">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2 ? (
                    <>
                      {siteConfig.address.line2}
                      <br />
                    </>
                  ) : null}
                  {siteConfig.address.city} {siteConfig.address.postcode}
                  <br />
                  {siteConfig.address.country}
                </address>
              ) : (
                <Tbc />
              )}
            </li>
          </ul>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-1 text-sm text-sand-100 underline decoration-sand-500 underline-offset-4 hover:decoration-sand-200"
          >
            Send an enquiry
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-[12px] text-sand-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} FEIFAN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
