import type { NextConfig } from "next";

// Static export for GitHub Pages (user site, so no basePath).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Each language has its own root layout, so the 404 page needs app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
