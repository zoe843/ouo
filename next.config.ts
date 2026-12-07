import type { NextConfig } from "next";

const mediaCacheHeaders = [{ key: "Cache-Control", value: "public, max-age=86400" }];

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
      { source: "/images/:path*", headers: mediaCacheHeaders },
      { source: "/music.mp3", headers: mediaCacheHeaders },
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
