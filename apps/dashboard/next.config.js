/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/dashboard',
        permanent: true
      },
      {
        source: '/user',
        destination: '/user/details',
        permanent: true
      }
    ]
  },
  images: {
    domains: ['ik.imagekit.io', 'images.unsplash.com']
  },
  basePath: '/store',
  //assetPrefix: '/store'
}
