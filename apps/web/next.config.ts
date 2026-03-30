import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@wizzle/ui",
    "@wizzle/config",
    "@wizzle/database",
    "@wizzle/syllabus",
    "@wizzle/ai",
    "@wizzle/utils"
  ]
};

export default nextConfig;

