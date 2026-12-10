import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { siteConfig } from "@/data/site";
import { Tbc } from "@/components/Tbc";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Shipping Policy",
  description:
    "How FEIFAN handles worldwide dispatch, delivery estimates, delivery charges and damaged parcels.",
  path: "/shipping-policy"
});

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      title="Shipping Policy"
      intro="Where we deliver, how long it takes, and what happens if something goes wrong in transit. Figures still being confirmed with our carrier are marked clearly."
    >
      <h2>1. Where we deliver</h2>
      <p>
        Worldwide delivery is available where FedEx or UPS service is available. If FedEx or UPS cannot
        serve your country, please contact us to discuss delivery options.
      </p>
      <p>
        Delivery availability and shipping charges are confirmed separately for each order.
      </p>

      <h2>2. Processing time</h2>
      <p>
        Orders are prepared after you confirm a written quote. Our standard dispatch window is{" "}
        <strong>{siteConfig.dispatchWindow ?? <Tbc />}</strong>. If an item is made to order, the
        production time is stated in your quote before you commit.
      </p>

      <h2>3. Delivery estimates</h2>
      <p>
        Estimated delivery after dispatch is <strong>within 15 days</strong>. Available carriers are
        <strong> FedEx and UPS</strong>. Estimates depend on the carrier and destination.
      </p>

      <h2>4. Delivery costs</h2>
      <p>
        Delivery charges are <strong>not included in the product price</strong>. The applicable delivery
        charge will be confirmed separately in the quotation before you confirm the order.
      </p>

      <h2>5. Tracking</h2>
      <p>
        We do not provide shipment tracking. Please contact us if you have a delivery question.
      </p>

      <h2>6. Failed deliveries and address errors</h2>
      <p>
        Please check the delivery address in your quote carefully. If a parcel is returned to us
        because the address was incorrect or nobody was available to receive it, we will contact you to
        arrange redelivery. A second delivery charge may apply, and we will always tell you the amount
        before re-dispatching.
      </p>

      <h2>7. Damaged or missing parcels</h2>
      <p>
        Inspect your parcel on arrival where possible. If an item arrives damaged, please contact us as
        soon as possible with photographs of the packaging and the item. We will arrange a replacement.
      </p>
      <p>
        If tracking shows the parcel as delivered but you cannot find it, contact us within 7 days and
        we will open a carrier investigation.
      </p>

      <h2>8. Split shipments</h2>
      <p>
        If a basket contains items with different availability, we may dispatch in more than one parcel
        at no extra cost to you. We will tell you if a split shipment is likely.
      </p>

      <h2>9. Contact</h2>
      <p>
        Shipping questions go to the{" "}
        <Link href="/contact">enquiry form</Link>. Our published contact details are{" "}
        <Tbc /> at the time of writing; a monitored address is required before the shop opens.
      </p>
    </PolicyLayout>
  );
}
