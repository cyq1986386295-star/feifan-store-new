import Link from "next/link";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { formatDateUK, POLICY_LAST_UPDATED } from "@/lib/format";
import { footerPolicyLinks } from "@/data/site";

interface PolicyLayoutProps {
  title: string;
  intro: string;
  lastUpdated?: string;
  children: ReactNode;
}

/**
 * Shared shell for policy pages: consistent heading, "draft" banner and a
 * sibling navigation so shoppers can move between policies.
 *
 * The banner is intentional: these policies cannot be final until the owner
 * supplies the trading address, contact email, delivery terms and returns
 * address. Publishing them as "done" would be misleading.
 */
export function PolicyLayout({ title, intro, lastUpdated = POLICY_LAST_UPDATED, children }: PolicyLayoutProps) {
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
          <li className="text-ink-800">{title}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[0.28fr_0.72fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Legal & policies</p>
          <nav aria-label="Policies" className="mt-4">
            <ul className="space-y-2 text-[13px]">
              {footerPolicyLinks.map((link) => {
                const active = link.label === title;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        active
                          ? "font-semibold text-ink-950"
                          : "text-ink-500 hover:text-ink-900"
                      }
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="mt-6 text-[11px] uppercase tracking-[0.14em] text-ink-400">
            Last updated
          </p>
          <p className="text-[12px] text-ink-600">{formatDateUK(lastUpdated)}</p>
        </aside>

        <article>
          <h1 className="text-3xl sm:text-4xl">{title}</h1>
          <p className="mt-4 text-[15px] leading-7 text-ink-600">{intro}</p>

          <div className="mt-6 flex gap-2.5 rounded-xl border border-dashed border-ink-300 bg-white px-4 py-3 text-[12px] leading-5 text-ink-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
            <p>
              Working draft. Business details still being supplied are marked{" "}
              <span className="tbc">To be confirmed</span>. This page is reviewed against UK
              consumer law and updated before the shop starts accepting orders.
            </p>
          </div>

          <div className="prose-policy mt-8">{children}</div>
        </article>
      </div>
    </div>
  );
}

export default PolicyLayout;
