import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/christmas", destination: "/christmas/index.html" },
      { source: "/christmas/", destination: "/christmas/index.html" },
    ];
  },
};

export default nextConfig;
