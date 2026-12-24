import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Même code = mêmes fichiers : relancer une mise en ligne ne change alors rien sur le site.
  generateBuildId: async () => process.env.GITHUB_SHA?.slice(0, 12) ?? null,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
