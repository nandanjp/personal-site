import type { NextConfig } from "next";

// Images are plain <img> elements (paper-ui's Image) pointed at Netlify's Image
// CDN by lib/netlify-image-loader.ts, so next/image needs no configuration here.
// The hosts that CDN may fetch from are listed under [images] in netlify.toml.
const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
