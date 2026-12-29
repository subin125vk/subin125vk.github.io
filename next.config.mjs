/** @type {import('next').NextConfig} */
const nextConfig = {
  // Writes a plain static site to out/, so any static host can serve it.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
