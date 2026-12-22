'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LinkButton } from '@/components/ui'
import { cn } from '@/lib/cn'

const LINKS = [
  { href: '/explore', label: 'Find' },
  { href: '/extension', label: 'Extension' },
  { href: '/developers', label: 'Developers' },
  { href: '/playbook', label: 'How it works' },
] as const

// Mobile menu adds the host path, which desktop reaches through page CTAs.
const MOBILE_LINKS = [...LINKS, { href: '/start', label: 'Host a club' }] as const

const MENU_ID = 'mobile-nav-menu'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + '/')
}

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close when the route changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-6 h-16 flex items-center justify-between gap-3 md:gap-6">
        <Link href="/" className="text-lg font-semibold tracking-tight flex items-center gap-2.5 shrink-0">
          <span className="live-dot" />
          Vibeclubs
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm">
          {LINKS.map((l) => {
            const active = isActive(pathname, l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'transition relative',
                  active ? 'text-white' : 'text-white/60 hover:text-white',
                )}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-[19px] left-0 right-0 h-[2px] bg-amber-400" />
                )}
              </Link>
            )
          })}
          <a
            href="https://github.com/frankxai/vibeclubs"
            target="_blank"
            rel="noreferrer noopener"
            className="text-white/60 hover:text-white transition"
          >
            GitHub ↗
          </a>
        </div>

        <div className="flex items-center gap-2 md:gap-0 min-w-0">
          <LinkButton href="/#try-it" variant="primary" size="sm">
            Try the proof
          </LinkButton>
          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id={MENU_ID}
        hidden={!open}
        className="md:hidden border-t border-white/5 bg-black/90 backdrop-blur-xl"
      >
        <ul className="px-4 sm:px-6 py-3 flex flex-col">
          {MOBILE_LINKS.map((l) => {
            const active = isActive(pathname, l.href)
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between py-3 text-base border-b border-white/5 transition',
                    active ? 'text-white' : 'text-white/70 hover:text-white',
                  )}
                >
                  {l.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                </Link>
              </li>
            )
          })}
          <li>
            <a
              href="https://github.com/frankxai/vibeclubs"
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
              className="flex py-3 text-base text-white/70 hover:text-white transition"
            >
              GitHub ↗
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
