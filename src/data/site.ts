/**
 * SINGLE SOURCE OF TRUTH for every real-world business detail on the site.
 *
 * Anything below marked `null` is NOT yet supplied by the business owner and is
 * rendered as "To be confirmed" (never invented). Fill these in, then the
 * affected pages, footer, JSON-LD and policy boilerplate update automatically.
 *
 * See README.md -> "Details we still need from you" for the full checklist.
 */

export type Nullable<T> = T | null;

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  legalName: Nullable<string>;
  /** Two-letter ISO country, used by hreflang/JSON-LD. */
  country: string;
  /** Absolute site URL, no trailing slash. */
  url: string;
  shortDescription: string;
  longDescription: string;
  /** Business contact details - all to be supplied by the owner. */
  contactEmail: Nullable<string>;
  supportEmail: Nullable<string>;
  phone: Nullable<string>;
  /** Trading address (must match the business registration). */
  address: {
    line1: Nullable<string>;
    line2: Nullable<string>;
    city: Nullable<string>;
    postcode: Nullable<string>;
    country: string;
  };
  /** UK company registration / VAT - required on UK B2C sites. */
  companyNumber: Nullable<string>;
  vatNumber: Nullable<string>;
  /** Typical dispatch / delivery windows. Confirm before publishing. */
  dispatchWindow: Nullable<string>;
  deliveryEstimate: Nullable<string>;
  /** Return window in days (UK distance selling minimum is 14 days). */
  returnsWindowDays: number;
  /** Where enquiries land when no form endpoint is configured. */
  enquiryFallbackNote: string;
  social: SocialLink[];
  /** Opening hours string, e.g. "Mon-Fri, 09:00-17:00 (UK)". */
  openingHours: Nullable<string>;
  /** Registered supervisory authority for complaints (UK: ICO for data). */
  dataProtectionAuthority: string;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://feifan2020.com").replace(/\/+$/, "");

export const siteConfig: SiteConfig = {
  name: "FEIFAN",
  legalName: "Guangzhou Feifan Gifts Co., Ltd.",
  country: "CN",
  url: siteUrl,
  shortDescription:
    "FEIFAN creates personalised ceramic gifts and keepsakes from your own artwork, with straightforward pricing and worldwide enquiry support.",
  longDescription:
    "FEIFAN creates a focused collection of personalised ceramic gifts. Choose a shape, contact us, and send high-resolution artwork after the enquiry. Production begins after the quotation, payment, image and design have all been confirmed.",
  // TODO(owner): a monitored mailbox is required before launch (also used by the
  // enquiry fallback and by the policy pages for data-protection requests).
  contactEmail: "1986386295@qq.com",
  supportEmail: "1986386295@qq.com",
  phone: "+86 13570033165",
  address: {
    line1: "C Building 202, No. 11 Lianbian Bianxi Street, Helong Subdistrict",
    line2: "Baiyun District",
    city: "Guangzhou",
    postcode: null,
    country: "China"
  },
  companyNumber: "91440101MA9JUK68B70",
  vatNumber: null,
  dispatchWindow: "Within 15 days",
  deliveryEstimate: "Within 15 days after dispatch; carrier: FedEx or UPS",
  returnsWindowDays: 14,
  enquiryFallbackNote:
    "The enquiry service is not connected yet. Please try again later or contact us using the published email address.",
  social: [],
  openingHours: "Monday to Friday, 09:00–12:00 and 14:00–18:00 (China Standard Time, UTC+8)",
  dataProtectionAuthority: "the applicable local data protection authority"
};

export const navigation = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const footerPolicyLinks = [
  { href: "/shipping-policy", label: "Shipping Policy" },
  { href: "/returns-policy", label: "Returns & Refunds" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" }
];

/** Marketing/legal copy that still needs a human decision. */
export const pendingDecisions = [
  "Registered company name, company number and VAT status",
  "Trading address and a monitored support email address",
  "Delivery costs, dispatch cut-off time and carrier partners",
  "Returns address and who pays return postage",
  "Approved product names, specifications and photography",
  "Final product and delivery terms for future updates",
  "Payment provider onboarding (ANTOM) before checkout is switched on"
];

export function hasContactEmail(): boolean {
  return Boolean(siteConfig.contactEmail ?? siteConfig.supportEmail);
}

export function primaryContactEmail(): string | null {
  return siteConfig.contactEmail ?? siteConfig.supportEmail ?? null;
}
