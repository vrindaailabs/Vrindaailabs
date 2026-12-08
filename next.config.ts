import path from "path";
import type { NextConfig } from "next";

const backendUrl = new URL(
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
);

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    remotePatterns: [
      {
        protocol: backendUrl.protocol.slice(0, -1) as "http" | "https",
        hostname: backendUrl.hostname,
        ...(backendUrl.port ? { port: backendUrl.port } : {}),
        pathname: "/uploads/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/uploads/media/:path*",
        destination: `${backendUrl.origin}/uploads/media/:path*`,
      },
    ];
  },
};

export default nextConfig;