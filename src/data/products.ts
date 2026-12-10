import type { Product, ProductCategory, ProductCategoryId } from "@/types/product";

export const productCategories: ProductCategory[] = [
  { id: "ceramic-gifts", label: "Ceramic Gifts", blurb: "Personalised ceramic pieces made from your artwork." },
  { id: "photo-gifts", label: "Photo Gifts", blurb: "Custom ceramic gifts created from your images." },
  { id: "personalised-gifts", label: "Personalised Gifts", blurb: "Meaningful shapes for celebrations and special moments." },
  { id: "sublimation-blanks", label: "Custom Shapes", blurb: "Choose a shape, then send your high-resolution artwork." },
  { id: "glass-gifts", label: "Gift Collection", blurb: "A considered collection of made-to-order gifts." }
];

const sharedDescription = [
  "A ceramic personalised gift made from the image or design you provide.",
  "Please contact us first. After we confirm the quotation, payment, image and design, production can begin.",
  "High-resolution artwork can be sent after contact in JPG, PNG, PSD or AI format."
];

const sharedFeatures = [
  "Ceramic material",
  "Available sizes: 3–5 inches",
  "USD 60 per piece, including product, customisation, production and packaging",
  "Bubble bag and white box packaging",
  "Delivery charges calculated separately"
];

const specs = (sku: string) => [
  { label: "SKU", value: sku },
  { label: "Material", value: "Ceramic" },
  { label: "Size", value: "Available sizes: 3–5 inches" },
  { label: "Price", value: "USD 60 per piece" },
  { label: "Packaging", value: "Bubble bag + white box" },
  { label: "Artwork files", value: "JPG, PNG, PSD or AI" }
];

const makeProduct = (
  id: string,
  slug: string,
  name: string,
  category: ProductCategoryId,
  image: string,
  accent: { from: string; to: string }
): Product => ({
  id,
  slug,
  name,
  tagline: "A made-to-order ceramic gift personalised with your artwork.",
  category,
  summary: "Ceramic personalised product, available in 3–5 inch sizes and made after artwork confirmation.",
  description: sharedDescription,
  features: sharedFeatures,
  specifications: specs(id),
  sku: id,
  pricePence: 6000,
  currency: "USD",
  availability: "made-to-order",
  images: [image],
  imageAlt: `${name} ceramic product image`,
  accent,
  draftContent: false
});

export const products: Product[] = [
  makeProduct("FF20-SQ-001", "shallow-square-ceramic-plate", "Shallow Square Ceramic Plate", "ceramic-gifts", "/products/shallow-square.jpg", { from: "#f6e6d5", to: "#b77b55" }),
  makeProduct("FF20-HRT-002", "shallow-heart-ceramic-plate", "Shallow Heart Ceramic Plate", "personalised-gifts", "/products/shallow-heart.jpg", { from: "#f8dfe1", to: "#b85c66" }),
  makeProduct("FF20-HEX-003", "deep-hexagon-ceramic-plate", "Deep Hexagon Ceramic Plate", "ceramic-gifts", "/products/deep-hexagon.jpg", { from: "#e9e2d8", to: "#8a765d" }),
  makeProduct("FF20-STR-004", "star-shaped-ceramic-plate", "Star-Shaped Ceramic Plate", "personalised-gifts", "/products/star-shaped.jpg", { from: "#eee6d4", to: "#ad8a48" }),
  makeProduct("FF20-WAV-005", "wavy-ceramic-plate", "Wavy Ceramic Plate", "ceramic-gifts", "/products/wavy.jpg", { from: "#e4eee8", to: "#6f927c" }),
  makeProduct("FF20-WVS-006", "wavy-square-ceramic-plate", "Wavy Square Ceramic Plate", "ceramic-gifts", "/products/wavy-square.jpg", { from: "#f2e1dc", to: "#b57267" }),
  makeProduct("FF20-REC-007", "rectangular-ceramic-plate", "Rectangular Ceramic Plate", "photo-gifts", "/products/rectangular.jpg", { from: "#e7e0d6", to: "#907459" }),
  makeProduct("FF20-SHX-008", "shallow-hexagon-ceramic-plate", "Shallow Hexagon Ceramic Plate", "ceramic-gifts", "/products/shallow-hexagon.jpg", { from: "#e5e1ee", to: "#786b91" }),
  makeProduct("FF20-DRD-009", "deep-round-ceramic-plate", "Deep Round Ceramic Plate", "photo-gifts", "/products/deep-round.jpg", { from: "#e7edf4", to: "#718ba3" }),
  makeProduct("FF20-RSQ-010", "rounded-square-ceramic-plate", "Rounded Square Ceramic Plate", "photo-gifts", "/products/rounded-square.jpg", { from: "#e2eff3", to: "#5f8996" })
];

export function getProductBySlug(slug: string): Product | undefined { return products.find((product) => product.slug === slug); }
export function getProductsByCategory(category: ProductCategoryId): Product[] { return products.filter((product) => product.category === category); }
export function getCategory(id: ProductCategoryId): ProductCategory | undefined { return productCategories.find((category) => category.id === id); }
export function getCategoryLabel(id: ProductCategoryId): string { return getCategory(id)?.label ?? "Collection"; }
export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return [...products.filter((product) => product.slug !== slug && product.category === current.category), ...products.filter((product) => product.slug !== slug && product.category !== current.category)].slice(0, limit);
}
export const featuredProducts: Product[] = products;
export function getProductImages(product: Product): string[] { return product.images.filter(Boolean); }
