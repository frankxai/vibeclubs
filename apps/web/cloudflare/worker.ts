import handler from 'vinext/server/fetch-handler'
import nextConfig from '../next.config.mjs'

type Handler = {
  fetch(request: Request, env: unknown, ctx: unknown): Response | Promise<Response>
}

/**
 * The www rule from next.config.mjs. vinext drops the query when a redirect leaves the host, which
 * would take the `code` out of a sign-in link.
 */
function redirectWww(request: Request): Response | null {
  const url = new URL(request.url)
  if (url.hostname !== 'www.vibeclubs.ai') return null
  const location = `https://vibeclubs.ai${url.pathname}${url.search}`
  return new Response(null, { status: 308, headers: { Location: location } })
}

/** `next start` refuses anything but GET and HEAD on these two. vinext answers 200 or 204. */
function refuseWrite(request: Request): Response | null {
  const { pathname } = new URL(request.url)
  if (pathname !== '/robots.txt' && pathname !== '/agents.md') return null
  if (request.method === 'GET' || request.method === 'HEAD') return null
  return new Response(null, {
    status: 405,
    headers: [
      ['Allow', 'GET'],
      ['Allow', 'HEAD'],
    ],
  })
}

/** Answers made here never reach vinext, so they need the headers from next.config.mjs. */
async function withSiteHeaders(answer: Response | null): Promise<Response | null> {
  if (!answer) return null
  for (const rule of (await nextConfig.headers?.()) ?? []) {
    for (const { key, value } of rule.headers) answer.headers.set(key, value)
  }
  return answer
}

const worker = {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    const answer =
      (await withSiteHeaders(redirectWww(request) ?? refuseWrite(request))) ??
      (await (handler as Handler).fetch(request, env, ctx))
    // Vercel adds this header by itself. Cloudflare does not.
    const response = new Response(answer.body, answer)
    response.headers.set('Strict-Transport-Security', 'max-age=63072000')
    return response
  },
}

export default worker
