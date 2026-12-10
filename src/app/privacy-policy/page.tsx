import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { siteConfig } from "@/data/site";
import { Tbc } from "@/components/Tbc";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "What FEIFAN collects when you send an enquiry or use the basket, why we hold it, how long we keep it, and how to exercise your privacy rights.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      intro="What we collect, why we hold it, and how you can get it removed. Written for the UK GDPR and the Privacy and Electronic Communications Regulations (PECR)."
    >
      <h2>1. Who is responsible for your data</h2>
      <p>
        The data controller is <strong>{siteConfig.legalName ?? siteConfig.name}</strong>, trading as{" "}
        {siteConfig.name}. Registered address: <Tbc />. Company number:{" "}
        {siteConfig.companyNumber ?? <Tbc />}. Data protection contact: {siteConfig.contactEmail ?? <Tbc />}.
      </p>
      <p>
        Customer enquiries are handled through the website form and the published business contact email.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details</strong> - the name, email address, optional phone number and message
          you submit through the enquiry form, plus the basket contents attached to it.
        </li>
        <li>
          <strong>Order and quote records</strong> - correspondence about a quote, and the details
          needed to deliver and invoice if you go ahead.
        </li>
        <li>
          <strong>Technical data</strong> - the standard server logs produced by our hosting provider
          (IP address, browser type, requested page, timestamp) for security and troubleshooting.
        </li>
      </ul>
      <p>
        We do not collect payment card details on this website, and we do not run advertising or
        cross-site tracking scripts. There is no analytics package installed in this version.
      </p>

      <h2>3. Why we use it (lawful basis)</h2>
      <ul>
        <li>
          <strong>To answer your enquiry</strong> - legitimate interests, and steps taken at your
          request before entering a contract.
        </li>
        <li>
          <strong>To fulfil an order</strong> - performance of a contract.
        </li>
        <li>
          <strong>To keep records</strong> - legal obligation (tax and accounting records).
        </li>
        <li>
          <strong>To keep the site secure</strong> - legitimate interests in preventing abuse.
        </li>
      </ul>
      <p>
        We do not sell your data, and we do not use your enquiry details for marketing unless you
        separately opt in.
      </p>

      <h2>4. Cookies and local storage</h2>
      <p>
        This site sets no advertising or analytics cookies, so no cookie consent banner is required.
        Your basket is stored in your browser&apos;s <code>localStorage</code> under the key{" "}
        <code>feifan2020:cart:v1</code>. It never leaves your device until you submit an enquiry, and
        clearing your browser storage removes it.
      </p>
      <p>
        Hosting and security providers may set strictly necessary cookies to protect the service. These
        are exempt from consent under PECR.
      </p>

      <h2>5. Who we share it with</h2>
      <p>
        Only with processors needed to run the shop: our hosting provider, our email/form delivery
        provider, and - once payments are live - our payment provider (ANTOM). Each is bound by a data
        processing agreement. We will not transfer your data outside the UK/EEA without appropriate
        safeguards.
      </p>
      <p>
        Current processors: <Tbc label="Vendor list to be confirmed" />.
      </p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Enquiries that do not become orders: 12 months, then deleted.</li>
        <li>Order and invoice records: 6 years, as required by UK tax law.</li>
        <li>Server logs: 30 days, unless needed to investigate a security incident.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>Under the UK GDPR you can ask us to:</p>
      <ul>
        <li>confirm what personal data we hold and give you a copy</li>
        <li>correct anything inaccurate</li>
        <li>delete data we no longer need</li>
        <li>restrict or object to processing</li>
        <li>provide your data in a portable format</li>
        <li>withdraw consent where processing relies on it</li>
      </ul>
      <p>
        Use the <Link href="/contact">enquiry form</Link> and mark your message as a data request. We
        respond within one month.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you are unhappy with how we handled your data, tell us first so we can put it right. You can
        also complain to the {siteConfig.dataProtectionAuthority}.
      </p>

      <h2>9. Children</h2>
      <p>
        This shop is intended for adults. We do not knowingly collect data from anyone under 18. If you
        believe a child has sent us details, contact us and we will delete them.
      </p>

      <h2>10. Changes</h2>
      <p>
        If this policy changes materially we update the date at the top of the page. Where a change
        affects an enquiry already in progress, we tell you directly.
      </p>
    </PolicyLayout>
  );
}
