import type { NextConfig } from "next";

// Fully static export: the site can be hosted for free on GitHub Pages,
// Cloudflare Pages, Netlify or any static file host.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
