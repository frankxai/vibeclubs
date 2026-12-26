// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it, vi } from 'vitest'
import nextConfig from '../next.config.mjs'
import * as bundled from './stubs/files'
import worker from './worker'

vi.mock('vinext/server/fetch-handler', () => ({
  default: {
    fetch: (request: Request) => {
      const headers = new Headers({ 'x-path': new URL(request.url).pathname })
      headers.append('set-cookie', 'a=1; Path=/')
      headers.append('set-cookie', 'b=2; Path=/')
      return new Response('page', { status: 201, headers })
    },
  },
}))

const get = (url: string) => worker.fetch(new Request(url), {}, {})

describe('Cloudflare Worker', () => {
  it('keeps the code of a sign-in link when www redirects, as next.config.mjs does', async () => {
    const answer = await get('https://www.vibeclubs.ai/auth/callback?code=abc&next=/start')
    expect(answer.status).toBe(308)
    expect(answer.headers.get('location')).toBe(
      'https://vibeclubs.ai/auth/callback?code=abc&next=/start',
    )
    const [www] = (await nextConfig.redirects?.()) ?? []
    expect(www).toMatchObject({
      has: [{ type: 'host', value: 'www.vibeclubs.ai' }],
      destination: 'https://vibeclubs.ai/:path*',
      permanent: true,
    })
  })

  it('puts the headers from next.config.mjs on the www redirect', async () => {
    const answer = await get('https://www.vibeclubs.ai/start')
    expect(answer.headers.get('x-frame-options')).toBe('DENY')
    expect(answer.headers.get('x-content-type-options')).toBe('nosniff')
    expect(answer.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  })

  it('refuses writes to /robots.txt and /agents.md as next start does', async () => {
    for (const path of ['/robots.txt', '/agents.md']) {
      for (const method of ['POST', 'OPTIONS']) {
        const request = new Request(`https://vibeclubs.ai${path}`, { method })
        const answer = await worker.fetch(request, {}, {})
        expect(answer.status).toBe(405)
        expect(answer.headers.get('allow')).toBe('GET, HEAD')
        expect(answer.headers.get('x-frame-options')).toBe('DENY')
      }
    }
  })

  it('shows Reveal sections to visitors who ask for reduced motion', () => {
    const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
    expect(read('../components/motion/reveal.tsx').match(/data-reveal=\{REVEAL\}/g)).toHaveLength(2)
    expect(read('../app/layout.tsx')).toContain('[data-reveal]{opacity:1!important')
  })

  it('passes everything else on, with every cookie, and adds the header Vercel adds', async () => {
    const answer = await get('https://vibeclubs.ai/start')
    expect(answer.status).toBe(201)
    expect(answer.headers.get('x-path')).toBe('/start')
    expect(answer.headers.getSetCookie()).toEqual(['a=1; Path=/', 'b=2; Path=/'])
    expect(answer.headers.get('strict-transport-security')).toBe('max-age=63072000')
  })

  it('carries every club file under the path lib/clubs/content.ts reads', () => {
    const folder = fileURLToPath(new URL('../../../content/clubs', import.meta.url))
    expect(bundled.existsSync('/content/clubs')).toBe(true)
    expect(bundled.readdirSync('/content/clubs').sort()).toEqual(readdirSync(folder).sort())
    for (const file of readdirSync(folder)) {
      expect(bundled.readFileSync(`/content/clubs/${file}`, 'utf8')).toBe(
        readFileSync(`${folder}/${file}`, 'utf8'),
      )
    }
  })
})
