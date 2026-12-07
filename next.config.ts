import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ~/Documents has its own lockfile; pin the workspace root to this project.
  turbopack: { root: path.resolve(__dirname) },
  // A work's picture in the catalogue grows into its exhibit page (src/components/studio/exhibit/Grow.tsx).
  experimental: { viewTransition: true },
};

export default nextConfig;
