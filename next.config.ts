import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build plain HTML/CSS/JS into out/ for GitHub Pages
  output: "export",
  // Every route is a folder with index.html, matching the old Hugo URLs
  trailingSlash: true,
  // Images are optimized ahead of time by `npm run images`
  images: { unoptimized: true },
  // Agent notes live in the gitignored dev/ folder, so `next dev` doesn't write AGENTS.md at the root
  agentRules: false,
  experimental: {
    // Also keeps `next dev` and `next build` from writing upgrade reminders to AGENTS.md
    agentUpgrade: false,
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
