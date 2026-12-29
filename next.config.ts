import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used by the hero photo, 75 by everything else.
  output: "export",
  trailingSlash: true,
  images: { qualities: [75, 90], unoptimized: true },
};

export default nextConfig;
