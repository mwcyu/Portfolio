import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90], // 90 is for the hero sky: 75 smears the stars
    // the defaults plus 2560: without it a sharp laptop screen jumps from 2048 to a 2 MB sky
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
  },
};

export default nextConfig;
