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
  async headers() {
    return [
      {
        source: "/christmas/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
