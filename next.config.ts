import type { NextConfig } from "next";

// Static export: `npm run build` writes the whole site to ./out, served by Cloudflare (see wrangler.jsonc).
// Response headers live in public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 828, 1200, 2000],
    imageSizes: [240, 360],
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
