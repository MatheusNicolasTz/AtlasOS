import type { NextConfig } from "next";

/** DEPLOY_TARGET=pages produces a static export served from /AtlasOS
 *  (GitHub Pages). Local dev/build stay at the root path. */
const isPages = process.env.DEPLOY_TARGET === "pages";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isPages && {
    output: "export" as const,
    basePath: "/AtlasOS",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
