/// <reference types="vite/client" />
// Workers has no project folder to read from. The Cloudflare build points the `node:fs` import of
// lib/clubs/content.ts here, and the club files are placed in the bundle as text.
const files = Object.entries(
  import.meta.glob<string>('../../../../content/clubs/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
).map(([key, text]) => [key.replace(/^(\.\.\/)+/, ''), text] as const)

const below = (path: string) => files.filter(([name]) => `/${name}`.includes(`${path}/`))

export const existsSync = (path: string) => below(path).length > 0

export const readdirSync = (path: string) =>
  below(path).map(([name]) => name.slice(name.lastIndexOf('/') + 1))

export function readFileSync(path: string, _encoding: 'utf8'): string {
  const file = files.find(([name]) => path === `/${name}`)
  if (!file) throw new Error(`ENOENT: ${path} is not part of the Cloudflare build`)
  return file[1]
}
