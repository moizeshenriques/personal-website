import type { NextConfig } from "next";
import path from "node:path";

// Pin the workspace root to this folder. Without this, Next walks up and finds
// a stray package-lock.json in the home directory, treats that as the root, and
// tries to trace/watch the entire home folder — which hangs builds and dev.
const root = path.resolve();

const nextConfig: NextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
};

export default nextConfig;
