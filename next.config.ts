import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://cdn.prod.website-files.com/**"),
    ],
    qualities: [25, 50, 75, 100],
  },
};

export default nextConfig;
