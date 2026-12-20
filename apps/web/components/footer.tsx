import Link from 'next/link'
import type { Route } from 'next'

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-14 px-6 mt-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2 font-semibold mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
            Vibeclubs
          </div>
          <p className="text-white/50 leading-relaxed">
            Host a vibeclub. Lock in with your crew. Ship the thing.
          </p>
        </div>
        <Col title="Product">
          <A href="/explore">Find a vibeclub</A>
          <A href="/start">Host one</A>
          <A href="/extension">Chrome extension</A>
          <A href="/playbook">How it works</A>
        </Col>
        <Col title="Build">
          <A href="/developers">OSS packages</A>
          <A href="https://github.com/frankxai/vibeclubs">GitHub</A>
          <A href="https://github.com/frankxai/vibeclubs/issues">Issues</A>
        </Col>
        <Col title="Ecosystem">
          <A href="https://frankx.ai">FrankX</A>
          <A href="https://gencreator.ai">GenCreator</A>
          <A href="https://arcanea.ai">Arcanea</A>
        </Col>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-3 text-xs text-text-secondary">
        <div>© 2026 Frank Riemer · Starlight Intelligence</div>
        <div className="font-mono">
          <Link href="/privacy" className="hover:text-white mr-4">
            privacy
          </Link>
          <Link href="/terms" className="hover:text-white">
            terms
          </Link>
          <Link href="/refund" className="hover:text-white ml-4">
            refunds
          </Link>
          <a
            href="mailto:frank@frankx.ai?subject=VibeClubs%20support"
            className="hover:text-white ml-4"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  )
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-semibold mb-3">{title}</div>
      <ul className="space-y-2 text-white/50">{children}</ul>
    </div>
  )
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <li>
        <a href={href} className="hover:text-white/80 transition">
          {children}
        </a>
      </li>
    )
  }
  return (
    <li>
      <Link href={href as Route} className="hover:text-white/80 transition">
        {children}
      </Link>
    </li>
  )
}
