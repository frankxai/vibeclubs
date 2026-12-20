import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Container, Eyebrow, Section } from '@/components/layout/container'
import { Prose } from '@/components/patterns/prose'

export const metadata = { title: 'Terms' }

export default function Terms() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Section pad="md" className="pt-28">
        <Container width="md">
          <Eyebrow>Terms</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-8">Simple terms.</h1>
          <Prose>
            <p>
              Frank Riemer, proprietor of Starlight Intelligence, operates the hosted service under
              the trade name VibeClubs. The{' '}
              <a href="https://github.com/frankxai/vibeclubs/blob/main/LICENSE">MIT license</a>{' '}
              applies to the repository material it covers. The hosted service, branding, and
              third-party media have separate terms or rights.
            </p>
            <h2>Your content</h2>
            <p>
              You keep ownership of the club details and work you choose to save. Account-backed
              storage is currently closed; if it opens, Vibeclubs will not claim rights beyond what
              is needed to run the format.
            </p>
            <h2>Conduct</h2>
            <p>
              Don&apos;t be a jerk in public clubs. Don&apos;t host hate, harassment, or anything
              illegal. We can remove clubs or sessions that violate this rule. Self-hosters set
              their own rules.
            </p>
            <h2>Music + audio</h2>
            <p>
              The public build does not ship an ambient catalog or Suno integration. Bring only
              audio you have the right to use. Don&apos;t rebroadcast someone else&apos;s
              copyrighted music through Vibeclubs.
            </p>
            <h2>Fees and refunds</h2>
            <p>
              The hosted service is free during the open-core period and no payment method is
              collected. If a paid hosted plan opens, the offer page will state the price, billing
              period and refund terms before checkout. Paid plans will follow the 30-day
              no-questions refund standard described in the{' '}
              <a href="/refund">refund policy</a>.
            </p>
            <h2>Liability</h2>
            <p>
              The hosted service is provided as available. You retain any mandatory consumer rights.
              For help with the hosted service,{' '}
              <a href="mailto:frank@frankx.ai?subject=VibeClubs%20support">Customer support</a>.
            </p>
            <p className="text-white/40 text-xs mt-8">Last updated 2026-07-24.</p>
          </Prose>
        </Container>
      </Section>
      <Footer />
    </main>
  )
}
