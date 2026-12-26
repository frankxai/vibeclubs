import process from 'node:process'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // scripts/build-cloudflare.mjs sets CLOUDFLARE_BUILD; Vercel never does. There every page is rendered
  // on request, and this keeps titles and descriptions in <head>, as in the prerendered pages.
  ...(process.env.CLOUDFLARE_BUILD === '1' ? { htmlLimitedBots: /.*/ } : {}),
  reactStrictMode: true,
  typedRoutes: true,
  transpilePackages: [
    '@frankx/design-core',
    '@vibeclubs/vibe-mix',
    '@vibeclubs/pomodoro-sync',
    '@vibeclubs/ai-witness',
    '@vibeclubs/session-card',
    '@vibeclubs/suno-bridge',
  ],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.vibeclubs.ai' }],
        destination: 'https://vibeclubs.ai/:path*',
        permanent: true,
      },
      {
        source: '/favicon.ico',
        destination: '/icon.svg',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
