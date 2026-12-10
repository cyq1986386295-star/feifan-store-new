import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { siteConfig } from "@/data/site";
import { Tbc } from "@/components/Tbc";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Returns & Refunds",
  description:
    "How FEIFAN handles customised products, damaged items and printing errors.",
  path: "/returns-policy"
});

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout
      title="Returns & Refunds"
      intro="Your right to change your mind, how to return an item, and what we do when something is faulty."
    >
      <h2>1. Customised products</h2>
      <p>
        Customised products cannot be returned because of a change of mind after production has started.
        Production starts only after the quotation has been accepted, payment has been completed, and the
        image and design have been confirmed.
      </p>

      <h2>2. Condition of returned items</h2>
      <p>Items must come back in a resaleable condition:</p>
      <ul>
        <li>Unused, with no signs of wear, washing or assembly</li>
        <li>In the original packaging where possible, with tags and any seals intact</li>
        <li>Packed so the item is protected in transit</li>
      </ul>
      <p>
        You are responsible for the item while it is in transit back to us, so please use a tracked
        service and keep the receipt. We may reduce a refund if the value of the goods has been
        diminished by handling beyond what is necessary to check them.
      </p>

      <h2>3. Damage or printing errors</h2>
      <p>
        If an item arrives damaged or is printed incorrectly, please contact us as soon as possible with
        photographs and details of the issue. We will arrange a replacement. Please contact us before
        sending anything back; return instructions will be provided if needed.
      </p>

      <h2>4. Who pays return postage</h2>
      <p>
        If you are cancelling within your 14-day right, you pay the return postage unless we agreed
        otherwise in writing. If the item is faulty, damaged or not what you ordered, we pay for the
        return and refund the original delivery charge.
      </p>

      <h2>5. Exclusions</h2>
      <p>The following cannot be returned unless faulty:</p>
      <ul>
        <li>Items made to your specification or clearly personalised</li>
        <li>Items sealed for hygiene reasons where the seal has been broken</li>
        <li>Perishable goods</li>
        <li>Gift cards</li>
      </ul>
      <p>
        Any item in these categories is flagged in your quote before you confirm, so there are no
        surprises.
      </p>

      <h2>6. Refund timing</h2>
      <p>
        Refunds are issued to the original payment method within 14 days of us receiving the returned
        item or of you providing proof of return, whichever is earlier. Your bank may take a further
        3-5 working days to show the credit.
      </p>
      <p>
        Because online card payments are not yet enabled, refunds for orders placed during this period
        will follow the payment method agreed in your written quote.
      </p>

      <h2>7. Faulty goods</h2>
      <p>
        Goods must be as described, of satisfactory quality and fit for purpose. If something is
        faulty on arrival, contact us within 30 days and we will repair, replace or refund it. After 30
        days you keep your statutory rights under the Consumer Rights Act 2015, and we will work with
        you on a repair or replacement first.
      </p>

      <h2>8. Cancelling before dispatch</h2>
      <p>
        If you cancel before your order is dispatched, we cancel it and refund in full. Message us as
        soon as you can - dispatch is often same or next working day.
      </p>
    </PolicyLayout>
  );
}
