// eslint-disable-next-line @typescript-eslint/no-require-imports -- CommonJS config file loaded by Next, require is the module system here
const path = require('path')

const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()'
    }
]

/** @type {import('next').NextConfig} */
module.exports = {
    // Node server with only the files it needs: redirects and basePath need a
    // server, so not a static export.
    output: 'standalone',
    // pnpm keeps packages in the repo root's node_modules: trace from there.
    outputFileTracingRoot: path.join(__dirname, '../../'),
    reactStrictMode: true,
    poweredByHeader: false,
    async headers() {
        return [
            {
                source: '/:path*',
                headers: securityHeaders
            }
        ]
    },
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
        remotePatterns: [
            { protocol: 'https', hostname: 'ik.imagekit.io' },
            { protocol: 'https', hostname: 'images.unsplash.com' }
        ]
    },
    basePath: '/store'
}
