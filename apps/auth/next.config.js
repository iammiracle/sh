/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [
      "picsum.photos",
      "i.picsum.photos",
      "cdn.shopify.com",
      "images.unsplash.com",
      "scontent.fnuu1-1.fna.fbcdn.net",
    ],
  },
};

module.exports = nextConfig;
