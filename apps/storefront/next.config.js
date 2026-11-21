// eslint-disable-next-line @typescript-eslint/no-require-imports -- next.config.js is a CommonJS module, so require() is the only way to import here
const path = require('path')

const backofficeUrl = process.env.BACKOFFICE_URL || 'http://localhost:3003'

const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()'
    }
]

module.exports = {
    // Node server with only the files it needs (it renders pages per request).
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
    async rewrites() {
        return [
            {
                source: '/store/:path*',
                destination: `${backofficeUrl}/store/:path*`
            },
            {
                source: '/store',
                destination: `${backofficeUrl}/store/dashboard`
            }
        ]
    }
}
