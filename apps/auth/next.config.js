/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      "picsum.photos",
      "i.picsum.photos",
    ].map((hostname) => ({ hostname })),
  },
};

module.exports = nextConfig;
