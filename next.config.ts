import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "okie.com.au",
      },
    ],
  },
  turbopack: {
    // Force Turbopack to use this project root (workspace has another lockfile)
    root: __dirname,
  },
};

export default nextConfig;
