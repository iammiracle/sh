/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      "picsum.photos",
      "i.picsum.photos",
      "cdn.shopify.com",
      "images.unsplash.com",
      "scontent.fnuu1-1.fna.fbcdn.net",
    ].map((hostname) => ({ hostname })),
  },
};

module.exports = nextConfig;
