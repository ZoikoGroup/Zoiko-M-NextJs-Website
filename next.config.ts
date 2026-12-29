import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used by the hero photo, 75 by everything else.
  images: { qualities: [75, 90] },
};

export default nextConfig;
