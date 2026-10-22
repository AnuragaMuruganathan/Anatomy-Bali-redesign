import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge sits in the bottom-left corner, on top of the footer's base line.
  devIndicators: false,
  images: {
    // One format, one quality and a short width ladder keep the number of optimised variants Vercel generates and caches small.
    formats: ["image/webp"],
    qualities: [80],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [{ source: "/terms", destination: "/tcs", permanent: true }];
  },
};

export default nextConfig;
