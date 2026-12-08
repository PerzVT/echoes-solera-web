import type { NextConfig } from "next";

type RemotePatterns = NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]>;

function mediaRemotePatterns(): RemotePatterns {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  if (!base) return [];
  const url = new URL(base);
  const protocol: "http" | "https" = url.protocol === "http:" ? "http" : "https";
  const pathname = `${url.pathname.replace(/\/$/, "")}/**`;
  return [{ protocol, hostname: url.hostname, port: url.port, pathname }];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    remotePatterns: mediaRemotePatterns(),
  },
};

export default nextConfig;
