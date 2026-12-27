import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      { source: "/collection", destination: "/collection/index.html" },
      { source: "/fitness", destination: "/fitness/index.html" },
      { source: "/recap2026", destination: "/recap2026/index.html" },
      { source: "/arsenal2026", destination: "/arsenal2026/index.html" },
    ];
  },
};

export default nextConfig;
