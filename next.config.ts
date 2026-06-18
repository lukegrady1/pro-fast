import type { NextConfig } from "next";

// For GitHub Pages (project site) the app is served under /<repo>/.
// CI sets NEXT_PUBLIC_BASE_PATH=/pro-fast; local dev leaves it empty so the
// site stays at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export — GitHub Pages serves plain files (no Node server).
  output: "export",
  basePath,
  // Ensure asset URLs and trailing slashes resolve correctly on Pages.
  trailingSlash: true,
  images: {
    // GitHub Pages can't run the Next.js image optimizer.
    unoptimized: true,
  },
};

export default nextConfig;
