/** @type {import('next').NextConfig} */

// Baseline security headers applied to every route. A strict Content-Security
// Policy is intentionally left out to avoid breaking Next's inline styles,
// the theme script, framer-motion, and the Google Maps embed — see
// DEPLOYMENT.md for how to add a nonce-based CSP later if desired.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images load directly from their source in the browser instead of being
    // proxied through this server's optimizer — the server-side fetch to
    // Cloudinary can time out (ETIMEDOUT -> 500 on /_next/image). The custom
    // loader injects Cloudinary's own f_auto/q_auto/w_ transforms, so images
    // are still resized and optimized per device by Cloudinary's CDN.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  // Mongoose is a server-only package; keep it out of the client bundle.
  serverExternalPackages: ["mongoose"],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
