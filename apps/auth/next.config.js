/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      "picsum.photos",
      "i.picsum.photos",
    ].map((hostname) => ({ hostname })),
  },
};

module.exports = nextConfig;
