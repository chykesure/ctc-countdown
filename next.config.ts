import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* Hide the dev-tools badge from the live view. */
  devIndicators: false,
  images: {
    qualities: [75, 82],
  },
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
