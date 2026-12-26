// Cloudflare Workers build through vinext. Vercel keeps using `pnpm build`.
import { spawnSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import process from 'node:process'
import nextConfig from '../next.config.mjs'

const build =
  spawnSync('pnpm', ['exec', 'vite', 'build'], {
    stdio: 'inherit',
    env: { ...process.env, CLOUDFLARE_BUILD: '1' },
    shell: process.platform === 'win32',
  }).status ?? 1
if (build !== 0) process.exit(build)

// Build files are served without running the Worker, so the headers from next.config.mjs go in _headers.
const [{ headers }] = await nextConfig.headers()
const lines = headers.map(({ key, value }) => `  ${key}: ${value}`)
writeFileSync(
  'dist/client/_headers',
  [
    '/_next/static/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '  Strict-Transport-Security: max-age=63072000',
    ...lines,
    '',
  ].join('\n'),
)

// vinext rewrites .next/types/routes.d.ts. The validator an earlier `next build` left there no longer
// fits it and would fail `pnpm typecheck`; Next writes a new one on its next build.
rmSync('.next/types/validator.ts', { force: true })
