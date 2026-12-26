import handler from 'vinext/server/fetch-handler'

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

const worker = {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    const answer = redirectWww(request) ?? (await (handler as Handler).fetch(request, env, ctx))
    // Vercel adds this header by itself. Cloudflare does not.
    const response = new Response(answer.body, answer)
    response.headers.set('Strict-Transport-Security', 'max-age=63072000')
    return response
  },
}

export default worker
