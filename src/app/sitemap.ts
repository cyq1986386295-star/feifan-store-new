import type { MetadataRoute } from "next";
import { products, productCategories } from "@/data/products";
import { siteConfig } from "@/data/site";

/**
 * Sitemap generated from the product data file, so a new product is indexed
 * automatically. The basket and 404 are excluded on purpose.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/shipping-policy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/returns-policy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 }
  ];

  const categoryRoutes: MetadataRoute.Sitemap = productCategories.map((category) => ({
    url: `${base}/shop?category=${category.id}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.5
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${base}/products/${product.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
