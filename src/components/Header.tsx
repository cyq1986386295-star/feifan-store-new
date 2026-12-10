"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { navigation, siteConfig } from "@/data/site";
import { useCart } from "@/components/cart/CartProvider";

export function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-sand-50/95 backdrop-blur supports-[backdrop-filter]:bg-sand-50/80">
      <div className="bg-ink-950 text-sand-100">
        <div className="container-page flex h-9 items-center justify-center text-center text-[11px] font-medium tracking-[0.14em] uppercase sm:justify-between">
          <span className="hidden sm:inline">Worldwide delivery</span>
          <span>Personalised ceramic gifts — USD 60 per piece</span>
          <span className="hidden sm:inline">Made to order</span>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-800 hover:bg-ink-100 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/" className="group flex items-baseline gap-2">
            <span className="font-display text-xl tracking-[0.16em] text-ink-950 sm:text-2xl">
              {siteConfig.name}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-ink-400 sm:inline">
              Worldwide
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-sm transition-colors ${
                isActive(item.href)
                  ? "text-ink-950"
                  : "text-ink-600 hover:text-ink-950"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-ink-950 transition-transform duration-200 ${
                  isActive(item.href) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-ink-800 hover:bg-ink-100"
            aria-label={`Basket${hydrated && itemCount > 0 ? `, ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Basket</span>
            <span
              className={`ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-semibold ${
                hydrated && itemCount > 0
                  ? "bg-ink-950 text-sand-50"
                  : "bg-ink-100 text-ink-500"
              }`}
              aria-hidden="true"
            >
              {hydrated ? itemCount : 0}
            </span>
          </Link>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-ink-100 bg-sand-50 md:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex flex-col py-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-ink-100 py-3 text-base last:border-0 ${
                  isActive(item.href) ? "text-ink-950" : "text-ink-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/cart" className="py-3 text-base text-ink-600">
              Basket
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
