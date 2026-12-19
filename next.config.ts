import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages became sections of the home page; keep their links working.
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/skills", destination: "/#stack", permanent: true },
    ];
  },
};

export default nextConfig;
