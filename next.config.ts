import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/boba-night", destination: "/portfolio/boba-night", permanent: false },
      { source: "/vetonomics", destination: "/portfolio/vetonomics", permanent: false },
    ];
  },
};

export default nextConfig;
