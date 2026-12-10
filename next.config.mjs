/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  // Lint is a separate, explicit step (`npm run lint`) so a style warning can never
  // block a production deploy. Type errors DO fail the build.
  eslint: {
    ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: false
  },
  images: {
    // Product imagery is local and can be resized/formatted by Next's optimizer.
    remotePatterns: [],
    formats: ["image/avif", "image/webp"]
  },
  async headers() {
    return [
      {
        source: "/products/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      },
      {
        source: "/og-image.png",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      },
      {
        source: "/favicon.svg",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      }
    ];
  }, 
  experimental: {
    typedRoutes: false
  }
};

export default nextConfig;
