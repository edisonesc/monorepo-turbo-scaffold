import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/core", "@repo/project-a", "@repo/project-b"],
};

export default nextConfig;
