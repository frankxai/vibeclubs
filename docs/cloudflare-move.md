# Moving vibeclubs.ai to Cloudflare Workers

Written 26 December 2026. Nothing here is live: no deploy, domain, secret or paid setting was touched. `pnpm build` and Vercel work as before. Supabase stays as it is.

The review found five sections of `/extension` invisible on the Worker with "reduce motion" on. That is fixed, see "Review findings".

## Shape and why

Shape B, vinext 1.4.9, with Next.js 16.4.6.

- Shape A does not fit: club and profile pages, sign-in return and six API routes run on request.
- `vinext check` reported 95%, with `typedRoutes` and `reactStrictMode` partial. Neither changes what a visitor gets. The build and the comparison below passed, so OpenNext was not tried.

## Commands, from the repository root

- Build: `pnpm --filter @vibeclubs/web build:cloudflare`
- Deploy: `npx wrangler@4.177.0 deploy --config apps/web/dist/server/wrangler.json`

## What the Cloudflare build does differently

All in `apps/web`:

| File | Reason |
|---|---|
| `cloudflare/worker.ts` | Redirects `www` itself, because vinext drops the query there and a sign-in link would lose its code. Refuses writes to `/robots.txt` and `/agents.md` as Next does. Adds `Strict-Transport-Security`, which Vercel adds by itself. |
| `app/layout.tsx`, `components/motion/reveal.tsx` | With "reduce motion" on, shows the sections the server rendered hidden. |
| `cloudflare/stubs/files.ts`, `vite.config.mts` | Puts `content/clubs/*.md` in the bundle. Workers has no project folder. |
| `scripts/build-cloudflare.mjs` | Writes the headers for build files, which skip the Worker. |
| `next.config.mjs`, `CLOUDFLARE_BUILD` | Keeps titles and descriptions in `<head>`. |
| `app/privacy/page.tsx` | Names Cloudflare as the host in this build. |

vinext needs Vite 8. `pnpm-workspace.yaml` gives it to the web app only; tests and the extension stay on the pinned 6.4.3. The new lockfile also moves one indirect `postcss` from 8.5.34 to 8.5.35. The web app's `@vitejs/plugin-react` went from 4 to 6; only this build uses it.

## Proof, run in a container on 26 December 2026

- 152 requests without any variables, `wrangler dev` against `next start`: every page, public file, redirect and 404, seven methods on each API route, sign-in returns with hostile `next` values, and good and bad bodies. 122 gave the same answer: status, redirect target, headers, visible text, head tags, links and JSON-LD.
- The 30 others are explained:
  - `/privacy`: intended wording.
  - 7 unknown clubs, profiles, rooms and articles: 404 on both and the same page in a browser. Next sends its text by script, the Worker as HTML.
  - 4 share pictures from `/api/og`: same picture, slightly tighter letter spacing.
  - 7 requests (`//start`, and POST, PUT, OPTIONS on two pages): same status, one more `content-type`.
  - Non-GET requests to `/robots.txt` and `/agents.md` differed; fixed after the review.
  - 5 non-GET requests to `/llms.txt`: 405 or 204 instead of Next's 500.
- Sign-in, with a stand-in for Supabase behind both servers:
  - A good code sets the same session cookies with the same attributes and goes to the same page. A bad code gives the same answer.
  - Creating a club, saving a session and the AI brief answer the same signed in (200) and signed out (401). A foreign origin gets 403 from the AI brief on both. The recap route answers the same.
  - `/explore`, club, profile, start and sign-in pages show the same, with the database club included.
  - All calls to Supabase were the same on both sides (19 kinds), and so were the calls to the AI provider.
- Layout: 19 computed styles of every element on 15 pages at 375 and 1440 px, with "reduce motion" on. The same except `/privacy` (wording) and `/extension` (since fixed). Without "reduce motion", `/extension` ends the same.
- Weight, uncompressed, on `/`, `/start` and `/explore`: JavaScript 0 to 2% less, HTML 4 to 9 KB more. The site has no `next/image` pictures.
- `wrangler deploy --dry-run`: 1,930 KiB compressed. Limit 10 MB.
- 201 tests, lint, types, formatting and the voice, club, built-truth and release audits pass. Both builds pass, the extension too.
- Browser tests: 5 pass and 2 fail, the same two on both servers (see below).
- Not run: a real Supabase project, a real sign-in email, and a comparison with the live site. This container may not reach vibeclubs.ai.

## Names to set

Nothing is required. Without them, account features say they are closed and save nothing.

| Name | Kind | Read in |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | build variable, needed while building | `lib/supabase/server.ts`, `lib/supabase/client.ts`, `lib/hosted-config.ts`, `app/api/og/route.tsx`, `app/explore/page.tsx`, `app/club/[slug]/page.tsx` |
| `NEXT_PUBLIC_SITE_URL` | build variable; default `https://vibeclubs.ai` | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/agents.md/route.ts`, `app/club/[slug]/page.tsx` |
| `ANTHROPIC_API_KEY` | secret | `app/api/build-brief/route.ts`, `app/api/recap/route.ts`, `app/start/page.tsx` |
| `AI_BRIEF_ENABLED` | variable | `app/api/build-brief/route.ts`, `app/start/page.tsx` |
| `SUPABASE_SERVICE_ROLE_KEY` | secret | `lib/supabase/server.ts`, in a function nothing calls. Leave it unset. |

Crons: none.

## Only on Vercel today

The `www` redirect is in the code, so nothing is known to exist only on Vercel. Check the project's domain settings; they could not be read from here.

## Switch-over, each step after Frank's yes

1. Connect Workers Builds to this branch with the two commands above and set the names that are set on Vercel.
2. If sign-in is on: add `https://<test address>/auth/callback` to the allowed addresses in Supabase, sign in once for real, then remove it. The address for `vibeclubs.ai` does not change.
3. Compare the `workers.dev` address with the live site.
4. Merge, and point the build trigger to `main`.
5. Add Worker routes for `vibeclubs.ai/*` and `www.vibeclubs.ai/*` on the proxied records.
6. After a week without trouble, decide about the Vercel project.

Way back: remove the routes.

## Noticed, not fixed

- **Blank content for people with "reduce motion" on, on Vercel today.** `/explore` hides its club cards. Parts of `/developers`, club pages and profiles are hidden too. `components/motion/reveal.tsx` and `stagger.tsx` render hidden on the server, then drop the animation in the browser without making the content visible. On the Worker, `/extension` is now covered. On Vercel `/extension` is saved only because another mismatch (React error 418) makes React draw it again. One change in those two files should fix both hosts.
- Two browser tests in `apps/web/tests/e2e/smoke.spec.ts` (sign-in form, playbook index) no longer match the pages.
- `/llms.txt` answers 500 to anything but GET under Next.
- `/api/recap` calls the paid AI provider without sign-in or a limit once `ANTHROPIC_API_KEY` is set (`app/api/recap/route.ts`).
- A failed code exchange still sends the visitor on as if signed in, because Supabase returns the error instead of throwing it (`app/auth/callback/route.ts`).

## Review findings

26 December 2026. Checked with `next start` and `wrangler dev` side by side.

- **Fixed: `/extension` with "reduce motion".** In Chromium all five sections have opacity 1 with the setting on and off. With the new style removed from the page and the setting on, they are hidden again. The mark and the style exist only in the Cloudflare build. `/explore`, `/developers`, club pages and profiles keep the fault described above, as on Vercel; `stagger.tsx` is unchanged.
- **Fixed: the `www` redirect** now carries the headers from `next.config.mjs`.
- **Fixed: `/robots.txt` and `/agents.md`** answer 405 with `Allow: GET, HEAD` to anything but GET and HEAD.
- **Declined: `/llms.txt`.** The difference is real: `next start` answers 500 and the Worker 405. Matching it would mean writing a server error on purpose.
