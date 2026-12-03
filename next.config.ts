import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static portfolio — no backend, no database. Export a static site. */
  output: "export",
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
