import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Tbc } from "@/components/Tbc";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact & enquiries",
  description:
    "Send an enquiry to FEIFAN. Your basket is attached automatically and a person replies with a confirmed price, availability and delivery window.",
  path: "/contact"
});

const faqs = [
  {
    question: "Why is everything priced on request?",
    answer:
      "Supplier pricing is still being confirmed, so we quote each basket individually rather than publish a figure that could change. Your quote is valid in writing."
  },
  {
    question: "How quickly will I hear back?",
    answer:
      "Target response is one working day. Callback hours and staffing are being confirmed before launch, so the exact window is shown once our contact details are published."
  },
  {
    question: "Can I pay online?",
    answer:
      "Not yet. Card payments are being onboarded and this version only supports enquiries. Nothing is charged through this website."
  },
  {
      question: "Do you deliver worldwide?",
      answer:
        "Worldwide delivery is available where FedEx or UPS service is available. If neither carrier can serve your country, please contact us."
  }
];

export default function ContactPage() {
  return (
    <div className="container-page py-12 lg:py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">Talk to a person</h1>
        <p className="mt-4 text-[15px] leading-7 text-ink-600">
          Questions about a piece, a delivery date or a larger order? Send one enquiry - your basket
          comes with it, so you will not be asked to describe it twice.
        </p>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <Mail className="h-4 w-4 text-ink-500" aria-hidden="true" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
            Email
          </p>
          <p className="mt-1 text-[13px] leading-6 text-ink-800">
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-2">
                {siteConfig.contactEmail}
              </a>
            ) : (
              <Tbc />
            )}
          </p>
        </div>

        <div className="card p-5">
          <Phone className="h-4 w-4 text-ink-500" aria-hidden="true" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
            Phone
          </p>
          <p className="mt-1 text-[13px] leading-6 text-ink-800">
            {siteConfig.phone ? (
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="underline underline-offset-2">
                {siteConfig.phone}
              </a>
            ) : (
              <Tbc />
            )}
          </p>
        </div>

        <div className="card p-5">
          <MapPin className="h-4 w-4 text-ink-500" aria-hidden="true" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
            Address
          </p>
          <div className="mt-1 text-[13px] leading-6 text-ink-800">
            {siteConfig.address.line1 ? (
              <address className="not-italic">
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
          </div>
        </div>

        <div className="card p-5">
          <Clock className="h-4 w-4 text-ink-500" aria-hidden="true" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
            Opening hours
          </p>
          <p className="mt-1 text-[13px] leading-6 text-ink-800">
            {siteConfig.openingHours ?? <Tbc />}
          </p>
        </div>
      </section>

      <section id="enquiry" className="mt-14 scroll-mt-28">
        <EnquiryForm />
      </section>

      <section className="mt-16 border-t border-ink-100 pt-12">
        <h2 className="text-2xl">Before you write</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-sans text-sm font-semibold text-ink-950">{faq.question}</h3>
              <p className="mt-1.5 text-[13px] leading-6 text-ink-600">{faq.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[12.5px] leading-6 text-ink-500">
          For data protection requests (access, correction or deletion), please use the enquiry form
          above and mark it clearly. See the{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          for what we store and how long we keep it.
        </p>
      </section>
    </div>
  );
}
