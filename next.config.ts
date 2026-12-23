import type { NextConfig } from "next";

// Static export: the site is plain HTML, CSS and JS in `out/`.
// ARTIFACT=1 builds with relative asset paths so `out/` also works when served from a sub-path.
const relative = process.env.ARTIFACT === "1";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(relative ? { assetPrefix: "./" } : {}),
};

export default nextConfig;
