import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/scores", destination: "/findings", permanent: true },
      { source: "/harness-scores", destination: "/findings/harness-scores", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/card",
        destination: "/card/index.html",
      },
      {
        source: "/card/",
        destination: "/card/index.html",
      },
      {
        source: "/shea",
        destination: "/shea/index.html",
      },
      {
        source: "/shea/",
        destination: "/shea/index.html",
      },
    ];
  },
};

export default nextConfig;
