import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { siteConfig } from "@/data/site";
import { Tbc } from "@/components/Tbc";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you use the FEIFAN website, send an enquiry, or accept a written quote for goods.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms of Service"
      intro="These terms cover your use of this website and any order you place after accepting a written quote from us."
    >
      <h2>1. About these terms</h2>
      <p>
        This website is operated by {siteConfig.legalName ?? siteConfig.name}, trading as{" "}
        {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Registered address: <Tbc />. By using
        the site you accept these terms. If you do not accept them, please do not use the site.
      </p>

      <h2>2. What this website does today</h2>
      <p>
        This version of the site is an <strong>enquiry service</strong>, not an online checkout. Adding
        items to the basket and submitting the enquiry form does not create a contract and takes no
        payment. Product prices are shown in USD and confirmed in the quotation.
      </p>

      <h2>3. Enquiries and quotes</h2>
      <ul>
        <li>An enquiry is a request for information, not an order.</li>
        <li>
          We reply with a written quote stating the price, delivery cost, estimated delivery date and
          any conditions.
        </li>
        <li>
          A contract is formed only when you accept that quote in writing and we confirm the order.
        </li>
        <li>
          Quotes are valid for 14 days unless stated otherwise, because supplier pricing can change.
        </li>
      </ul>

      <h2>4. Product information</h2>
      <p>
        We describe items as accurately as we can. Colours may render differently on different screens,
        and handmade or natural materials vary. Where a specification is marked &ldquo;to be
        confirmed&rdquo;, it has not yet been verified - ask us for the current data sheet before you
        order.
      </p>
      <p>
        Product images on this site are labelled placeholders until real photography is supplied. They
        are not photographs of the goods.
      </p>

      <h2>5. Prices and payment</h2>
      <p>
        Prices are quoted in US dollars (USD). The product price is USD 60 per piece and includes the
        product, customisation, production and packaging. Delivery is charged separately and shown in the quote.
        Any applicable import duties or local taxes are the customer&apos;s responsibility.
      </p>
      <p>
        Online card payments are not enabled in this version. Payment methods are agreed in the written
        quote. We never ask for card details by email or message.
      </p>

      <h2>6. Delivery, risk and title</h2>
      <p>
        Delivery is governed by our <Link href="/shipping-policy">Shipping Policy</Link>. Risk passes to
        you on delivery. Title passes once we have received payment in full.
      </p>

      <h2>7. Returns</h2>
      <p>
        Your cancellation and return rights are set out in our{" "}
        <Link href="/returns-policy">Returns &amp; Refunds</Link> policy. Nothing in these terms
        reduces your statutory rights under the Consumer Rights Act 2015.
      </p>

      <h2>8. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>submit false enquiries or use the form to send spam</li>
        <li>attempt to gain unauthorised access to the site or its data</li>
        <li>scrape, copy or resell the site content without permission</li>
        <li>use the site in a way that breaks applicable law</li>
      </ul>

      <h2>9. Intellectual property</h2>
      <p>
        The FEIFAN name, site design, copy and photography are owned by us or licensed to us. You
        may view and print pages for personal use; any other use needs written permission.
      </p>

      <h2>10. Liability</h2>
      <p>
        We do not exclude liability for death or personal injury caused by negligence, fraud, or
        anything else that cannot be excluded by law. Otherwise, our liability for any order is limited
        to the amount you paid for that order, and we are not liable for indirect or consequential
        losses such as lost profit or lost business.
      </p>
      <p>
        We do not guarantee uninterrupted access to the site and may suspend it for maintenance.
      </p>

      <h2>11. Events outside our control</h2>
      <p>
        We are not liable for delay caused by events beyond our reasonable control, such as carrier
        strikes, severe weather or supplier failure. We will tell you promptly and agree a new date or a
        refund.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the law of England and Wales. If you live in Scotland or Northern
        Ireland, you also benefit from the mandatory consumer protections of your own jurisdiction and
        may bring proceedings there.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms: use the <Link href="/contact">enquiry form</Link>. A monitored
        email address and postal address are published before the shop accepts orders.
      </p>
    </PolicyLayout>
  );
}
