import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static export
  images: {
    unoptimized: true, // 👈 disables server optimization, works with export
  },
};

export default nextConfig;
