import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const fastapi = process.env.FASTAPI_URL;
    if (!fastapi) return [];
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        {
          source: "/api/v1/:path*",
          destination: `${fastapi}/api/v1/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
