/**
 * Product domain types.
 *
 * V1 rule: prices are stored as integer cents (USD minor units, e.g. 6000 = $60.00)
 * to avoid floating-point rounding errors.
 */

export type ProductCategoryId =
  | "photo-gifts"
  | "ceramic-gifts"
  | "glass-gifts"
  | "personalised-gifts"
  | "sublimation-blanks";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  blurb: string;
}

export type ProductAvailability = "in-stock" | "made-to-order" | "enquire";

export interface ProductSpecification {
  label: string;
  /** Plain text. Use "To be confirmed" for anything not yet verified. */
  value: string;
}

export interface Product {
  /** Stable catalogue identifier, also used by future order records. */
  id: string;
  /** URL segment, lowercase kebab-case, stable once published. */
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategoryId;
  /** Short paragraph used on cards and in search/meta descriptions. */
  summary: string;
  /** Longer draft copy, one string per paragraph. */
  description: string[];
  features: string[];
  specifications: ProductSpecification[];
  sku: string;
  /** Integer cents, e.g. 6000 = $60.00. Kept as pricePence for V1 cart compatibility. */
  pricePence: number;
  currency: "USD";
  availability: ProductAvailability;
  /** Approved product photography as public paths. */
  images: string[];
  /** Alt text for the placeholder tile (real photography is still pending). */
  imageAlt: string;
  /** Two hex stops used by the deterministic SVG placeholder. */
  accent: { from: string; to: string };
  /** Marks draft catalogue copy that still needs owner approval. */
  draftContent: boolean;
}
