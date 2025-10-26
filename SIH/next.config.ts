import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static exports for Netlify
  output: 'export',
  // Disable trailing slash for cleaner URLs
  trailingSlash: false,
  // Images configuration for static export
  images: {
    unoptimized: true,
  },
  // Enable strict mode for better development experience
  reactStrictMode: true,
  // TypeScript configuration
  typescript: {
    ignoreBuildErrors: false,
  },
  // ESLint configuration
  eslint: {
    ignoreDuringBuilds: false,
  },
  // Compression configuration
  compress: true,
  // Environment variables that should be available to the client
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

export default nextConfig;
