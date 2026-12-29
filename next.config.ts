import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // Imported .svg files become React components (D-37). Files in public/ are served as
      // URLs and never imported, so they are unaffected.
      "*.svg": {
        as: "*.js",
        loaders: [{ loader: "@svgr/webpack", options: { svgo: false } }],
      },
    },
  },
};

export default nextConfig;
