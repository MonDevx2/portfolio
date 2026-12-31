import type { NextConfig } from 'next';

// GitHub Pages serves the site from /<repo>/, so the base path comes from the
// workflow (actions/configure-pages). Locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
