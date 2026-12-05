import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Vercel and local builds scoped to the Darb project directory.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
