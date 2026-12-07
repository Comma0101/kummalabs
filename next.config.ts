import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ~/Documents has its own lockfile; pin the workspace root to this project.
  turbopack: { root: path.resolve(__dirname) },
  // A work's picture in the catalogue grows into its exhibit page (src/components/studio/exhibit/Grow.tsx).
  // inlineCss: page CSS ships inside the HTML, so the first paint does not wait on stylesheet requests
  // (Lighthouse measured up to 2 s of render-blocking CSS on the exhibit pages without it).
  experimental: { viewTransition: true, inlineCss: true },
};

export default nextConfig;
