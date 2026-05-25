/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wedev-api.sky.pro",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/fitness/:path*",
        destination: "https://wedev-api.sky.pro/api/fitness/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
