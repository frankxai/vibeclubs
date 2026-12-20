import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Container, Eyebrow, Section } from '@/components/layout/container'
import { Prose } from '@/components/patterns/prose'

export const metadata = { title: 'Refund policy' }

export default function Refund() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Section pad="md" className="pt-28">
        <Container width="md">
          <Eyebrow>Refund policy</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-8">
            Nothing is charged today.
          </h1>
          <Prose>
            <p>
              Vibeclubs is free during the open-core period. No checkout is open and no payment
              method is collected, so there is nothing to refund. Creating a local invite, running a
              ritual or self-hosting the MIT packages never creates a charge.
            </p>

            <h2>Paid hosted plans when they open</h2>
            <p>
              If a paid hosted plan opens, the offer page will state the price, billing period, what
              the plan includes and the refund terms before checkout. Paid plans will carry a 30-day
              no-questions refund on the first paid period through the merchant of record named at
              checkout. You can cancel at any time, and the first payment is refunded on request
              when the plan did not fit your crew.
            </p>

            <h2>How to ask for a refund</h2>
            <p>
              Once a paid plan is live, reply to your receipt or email{' '}
              <a href="mailto:frank@frankx.ai?subject=VibeClubs%20refund%20request">
                frank@frankx.ai
              </a>{' '}
              within 30 days of the first payment with your order reference. The merchant of record
              returns the money to the original payment method.
            </p>

            <h2>Free and closed offers</h2>
            <p>
              Free features, the playbook, the open-core packages and offers that are not yet open
              have nothing to refund. When an offer page says checkout is closed, no order can be
              placed and no payment is taken.
            </p>

            <h2>Who sells to you</h2>
            <p>
              Vibeclubs is operated by Frank Riemer, proprietor of Starlight Intelligence, a Dutch
              eenmanszaak in Amsterdam. See the{' '}
              <a href="https://www.frankx.ai/legal/imprint">business imprint</a> for contact
              details, the <a href="/terms">terms</a> for the wider agreement and the{' '}
              <a href="/privacy">privacy notice</a> for how data is handled.
            </p>

            <h2>Statutory rights</h2>
            <p>
              This policy applies alongside any rights you have under mandatory consumer law.
              Nothing here limits those rights.
            </p>
            <p className="text-white/40 text-xs mt-8">Last updated 2026-12-20.</p>
          </Prose>
        </Container>
      </Section>
      <Footer />
    </main>
  )
}
