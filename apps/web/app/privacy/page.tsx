import { Footer } from '@/components/footer'
import { Nav } from '@/components/nav'
import { Container, Eyebrow, Section } from '@/components/layout/container'
import { Prose } from '@/components/patterns/prose'

export const metadata = { title: 'Privacy' }

// Set by vite.config.mts in the Cloudflare build only.
const host = process.env.CLOUDFLARE_BUILD === '1' ? 'Cloudflare' : 'Vercel'

export default function Privacy() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Section pad="md" className="pt-28">
        <Container width="md">
          <Eyebrow>Privacy</Eyebrow>
          <h1 className="mt-4 mb-8 text-4xl font-bold tracking-tight md:text-5xl">
            What the ritual can see.
          </h1>
          <Prose>
            <p>
              Frank Riemer, proprietor of Starlight Intelligence, a Dutch eenmanszaak in Amsterdam,
              trading as VibeClubs, is the controller for the personal data this notice covers.{' '}
              <a href="https://www.frankx.ai/legal/imprint">
                Business registration and contact details
              </a>
              .
            </p>
            <p>
              <strong>The local proof on the homepage sends nothing to Vibeclubs.</strong> Its
              invite, timer, ship note, recap text, and SVG card stay in your browser tab. Reloading
              clears them.
            </p>
            <h2>Your host pack</h2>
            <p>
              The /start builder saves the name, intended finish, and format choices in this browser
              until you reset the draft or clear site data. Copying and downloading happen locally.
              Nothing is published by creating a pack.
            </p>
            <p>
              When optional brief refinement is available, clicking “Refine with Claude” sends the
              craft, intended finish, and time budget to Anthropic. It does not send your club name,
              crew size, meeting choice, or date. Vibeclubs does not save the prompt or response to
              its database. A signed-in account has a daily request counter; previous-day counters
              are removed on that account’s next request.
            </p>
            <h2>Hosted accounts and live timing</h2>
            <p>
              Account-backed hosting is currently closed on the public site. When a reviewed build
              enables it, Supabase can hold your email, the vibeclubs you host, timer state, and the
              work you choose to save. Live timing needs a club identifier and timer state; it does
              not need your screen, voice, or page content.
            </p>
            <h2>Chrome extension</h2>
            <p>
              The extension renders an overlay and mixes audio locally with Web Audio. It does not
              read the content of the page underneath it. The public source runs its timer locally.
              A configured build can send timer state through Supabase Realtime. A recap request
              runs only after a person accepts the disclosure and enables it in their own browser.
            </p>
            <h2>Optional AI recap</h2>
            <p>
              AI recap is off by default. Before it can run, each person must accept the notice in
              their own extension and then enable it. The current extension recap event contains a
              club identifier, event type, and cycle count. It does not contain audio, video, chat,
              screen pixels, page content, a club name, a handle, a ship note, or prior recap text.
            </p>
            <p>
              Anthropic processes that structured request to generate the recap. The app code does
              not save the raw request or Claude response as a separate database record. A recap can
              become part of hosted history only if a signed-in client deliberately includes it in a
              run it saves.
            </p>
            <h2>Retention and deletion</h2>
            <p>
              The current database schema has no automatic expiry and no self-service delete
              control. If account-backed hosting opens, a saved record can remain in Supabase until
              the account is deleted or Vibeclubs support completes an authorized deletion. Under
              the current schema, deleting an account also deletes its saved history.
            </p>
            <h2>Your choices</h2>
            <p>
              For privacy requests,{' '}
              <a href="mailto:frank@frankx.ai?subject=VibeClubs%20privacy%20request">
                email Frank Riemer
              </a>
              . You can request access, correction, erasure, restriction or portability where
              applicable, object to processing, or withdraw consent. You may lodge a complaint with
              the{' '}
              <a href="https://www.autoriteitpersoonsgegevens.nl/">
                Dutch Data Protection Authority
              </a>
              .
            </p>
            <h2>Analytics boundary</h2>
            <p>
              No analytics provider is installed. Club names, handles, ship notes, and recap text
              are not sent to analytics.
            </p>
            <h2>Processors</h2>
            <p>
              {host} hosts the site. Supabase and Anthropic are present in source but their public
              account and recap paths stay closed until they have production receipts. The public
              build does not send requests to Suno.
            </p>
            <p className="mt-8 text-xs text-white/40">Last updated 2026-07-24.</p>
          </Prose>
        </Container>
      </Section>
      <Footer />
    </main>
  )
}
