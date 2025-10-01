/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placeholder.com",
      },
    ],
  },
  allowedDevOrigins: [
    "*.replit.dev",
    "*.repl.co", 
    "localhost",
    "127.0.0.1",
  ],
};

export default nextConfig;
