import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getCategoryLabel } from "@/data/products";
import { isPriceAvailable } from "@/lib/format";
import type { Product } from "@/types/product";

export const DEFAULT_OG_IMAGE = "/og-image.png";
export const SITE_NAME = siteConfig.name;

export function absoluteUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Product/policy pages that should not be indexed yet (e.g. thin content). */
  noIndex?: boolean;
  image?: string;
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
  image = DEFAULT_OG_IMAGE,
  type = "website"
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_GB",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: `${SITE_NAME} - ${title}` }]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
    }
  };
}

/**
 * Product structured data.
 *
 * When the price is not approved we deliberately omit `offers` rather than emit a
 * fake 0. A Product without an Offer is valid; a Product with a made-up price is
 * a rich-result policy violation and, worse, misleading.
 */
export function buildProductJsonLd(product: Product) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const priced = isPriceAvailable(product.pricePence);

  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    sku: product.sku,
    url,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: getCategoryLabel(product.category),
    additionalProperty: product.specifications
      .filter((spec) => spec.value && spec.value !== "To be confirmed")
      .map((spec) => ({
        "@type": "PropertyValue",
        name: spec.label,
        value: spec.value
      }))
  };

  // Product imagery is a placeholder in V1; do not advertise it as real imagery.
  if (priced) {
    base.offers = {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      price: (product.pricePence! / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: SITE_NAME }
    };
  }

  return base;
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function buildOrganizationJsonLd() {
  const sameAs = siteConfig.social.map((link) => link.href);
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: SITE_NAME,
    url: siteConfig.url,
    description: siteConfig.shortDescription,
    areaServed: "Worldwide",
    ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {})
  };
}
