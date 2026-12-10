import Image from "next/image";
import type { Product } from "@/types/product";

/**
 * Product imagery with responsive sizing and stable layout dimensions.
 * The local catalogue images are served through Next's image optimizer so the
 * browser can request an appropriately sized format for each viewport.
 */

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word[0] ?? ""))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

interface ProductImageProps {
  product: Pick<Product, "slug" | "name" | "accent" | "category" | "images">;
  className?: string;
  /** Show the small caption strip at the bottom of the tile. */
  showCaption?: boolean;
  /** Load immediately for visible above-the-fold images. */
  priority?: boolean;
  /** Responsive image width hint for Next's optimizer. */
  sizes?: string;
}

export function ProductImage({
  product,
  className = "",
  showCaption = true,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, 50vw"
}: ProductImageProps) {
  const image = "images" in product && Array.isArray((product as Product & { images?: string[] }).images)
    ? (product as Product & { images?: string[] }).images?.[0]
    : undefined;
  if (image && !image.includes("PLACEHOLDER")) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        <Image
          src={image}
          alt={`${product.name} product image`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain"
        />
        {showCaption && (
          <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-ink-950/55 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/85">
            Product image
          </p>
        )}
      </div>
    );
  }
  const gradientId = `ph-grad-${product.slug}`;
  const patternId = `ph-grid-${product.slug}`;
  const monogram = initials(product.name) || "FF";

  return (
    <div className={`relative overflow-hidden bg-ink-100 ${className}`}>
      <svg
        role="img"
        aria-label={`${product.name} - product image pending`}
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={product.accent.from} />
            <stop offset="100%" stopColor={product.accent.to} />
          </linearGradient>
          <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0v20" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="400" height="400" fill={`url(#${gradientId})`} />
        <rect width="400" height="400" fill={`url(#${patternId})`} />

        {/* Framing rules - reads as a deliberate placeholder, not a broken image */}
        <rect
          x="24"
          y="24"
          width="352"
          height="352"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="1"
        />

        <text
          x="200"
          y="205"
          textAnchor="middle"
          fill="#ffffff"
          fillOpacity="0.92"
          fontSize="92"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="2"
        >
          {monogram}
        </text>

        <text
          x="200"
          y="245"
          textAnchor="middle"
          fill="#ffffff"
          fillOpacity="0.85"
          fontSize="13"
          fontFamily="Helvetica, Arial, sans-serif"
          letterSpacing="3.5"
        >
          IMAGE PENDING
        </text>
      </svg>

      {showCaption && (
        <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-ink-950/55 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/85">
          Placeholder - photography to be supplied
        </p>
      )}
    </div>
  );
}

export default ProductImage;
