// Cloudflare build only (`pnpm build:cloudflare`). Vercel keeps using `next build`.
import { fileURLToPath } from 'node:url'
import { cloudflare } from '@cloudflare/vite-plugin'
import vinext from 'vinext'
import { defineConfig, type Plugin } from 'vite'

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const clubFiles: Plugin = {
  name: 'vibeclubs:club-files',
  enforce: 'pre',
  // Node built-ins never reach resolveId in a Workers build, so the import itself is rewritten.
  transform(code, id) {
    if (id !== local('./lib/clubs/content.ts')) return
    const changed = code.replace(
      "from 'node:fs'",
      `from ${JSON.stringify(local('./cloudflare/stubs/files.ts'))}`,
    )
    if (changed === code) throw new Error('lib/clubs/content.ts no longer imports node:fs')
    return { code: changed, map: null }
  },
}

export default defineConfig({
  define: { 'process.env.CLOUDFLARE_BUILD': JSON.stringify('1') },
  plugins: [
    clubFiles,
    vinext(),
    cloudflare({ viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] } }),
  ],
})
