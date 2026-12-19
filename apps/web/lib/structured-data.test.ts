import fs from 'node:fs'
import path from 'node:path'
import * as React from 'react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import RootLayout from '../app/layout'
import {
  ORGANIZATION_ID,
  SITE_STRUCTURED_DATA,
  SITE_URL,
  SOFTWARE_APPLICATION_SCHEMA,
  WEBSITE_ID,
  serializeJsonLd,
} from './structured-data'

// The root vitest config transforms TSX with the classic runtime, so JSX in the
// imported layout looks for a global `React` when rendered here.
Object.assign(globalThis, { React })

const webRoot = path.resolve(import.meta.dirname, '..')

/** Types declared anywhere in a payload, including nested nodes. */
function collectTypes(value: unknown, seen = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const entry of value) collectTypes(entry, seen)
    return seen
  }
  if (value && typeof value === 'object') {
    for (const [key, entry] of Object.entries(value)) {
      if (key === '@type' && typeof entry === 'string') seen.add(entry)
      else collectTypes(entry, seen)
    }
  }
  return seen
}

/** Every `@id` reference a payload points at, excluding its own definitions. */
function referencedIds(value: unknown, ids = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const entry of value) referencedIds(entry, ids)
    return ids
  }
  if (value && typeof value === 'object') {
    const node = value as Record<string, unknown>
    const isIdOnly = Object.keys(node).length === 1 && typeof node['@id'] === 'string'
    if (isIdOnly) ids.add(node['@id'] as string)
    for (const entry of Object.values(node)) referencedIds(entry, ids)
  }
  return ids
}

function definedIds(value: unknown, ids = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const entry of value) definedIds(entry, ids)
    return ids
  }
  if (value && typeof value === 'object') {
    const node = value as Record<string, unknown>
    if (typeof node['@id'] === 'string' && Object.keys(node).length > 1) ids.add(node['@id'])
    for (const entry of Object.values(node)) definedIds(entry, ids)
  }
  return ids
}

/** Parses the JSON-LD blocks out of rendered HTML. Throws when a block is not JSON. */
function emittedPayloads(html: string): unknown[] {
  return [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1] as string))
}

describe('site structured data', () => {
  it('round-trips through the serializer as valid JSON', () => {
    const serialized = serializeJsonLd(SITE_STRUCTURED_DATA)
    expect(() => JSON.parse(serialized)).not.toThrow()
    expect(JSON.parse(serialized)).toEqual(JSON.parse(JSON.stringify(SITE_STRUCTURED_DATA)))
  })

  it('emits Organization and WebSite for the real site', () => {
    const types = collectTypes(SITE_STRUCTURED_DATA)
    expect(types).toContain('Organization')
    expect(types).toContain('WebSite')

    const [organization, website] = SITE_STRUCTURED_DATA['@graph']

    expect(organization).toMatchObject({ name: 'Vibeclubs', url: SITE_URL, '@id': ORGANIZATION_ID })
    expect(website).toMatchObject({ name: 'Vibeclubs', url: SITE_URL, '@id': WEBSITE_ID })
    expect(website.publisher).toEqual({ '@id': ORGANIZATION_ID })
  })

  it('keeps the SoftwareApplication and its free Offer intact', () => {
    expect(SOFTWARE_APPLICATION_SCHEMA).toMatchObject({
      '@type': 'SoftwareApplication',
      name: 'Vibeclubs',
      url: SITE_URL,
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Web, Chrome',
      codeRepository: 'https://github.com/frankxai/vibeclubs',
    })
    expect(SOFTWARE_APPLICATION_SCHEMA.offers).toEqual({
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    })
    expect(collectTypes(SOFTWARE_APPLICATION_SCHEMA)).toContain('Offer')
  })

  it('declares no unverified entity data', () => {
    const payload = JSON.parse(JSON.stringify(SITE_STRUCTURED_DATA)) as Record<string, unknown>
    const forbidden = [
      'Person',
      'PostalAddress',
      'sameAs',
      'founder',
      'employee',
      'address',
      'telephone',
      'email',
      'aggregateRating',
      'priceRange',
      'logo',
    ]
    const types = collectTypes(payload)
    expect(types).not.toContain('Person')
    expect(types).not.toContain('PostalAddress')
    for (const key of forbidden) expect(JSON.stringify(payload)).not.toContain(`"${key}"`)
  })

  it('resolves every @id reference inside the payload', () => {
    const defined = definedIds(SITE_STRUCTURED_DATA)
    for (const id of referencedIds(SITE_STRUCTURED_DATA)) expect(defined).toContain(id)
  })

  it('renders the site entities into the root layout HTML', () => {
    const html = renderToStaticMarkup(createElement(RootLayout, { children: null }))
    const payloads = emittedPayloads(html)
    expect(payloads.length).toBeGreaterThan(0)

    const types = new Set(payloads.flatMap((payload) => [...collectTypes(payload)]))
    expect(types).toContain('Organization')
    expect(types).toContain('WebSite')
  })

  it('escapes the serializer output so a value cannot close the script tag', () => {
    const serialized = serializeJsonLd({ name: '</script><script>alert(1)</script>' })
    expect(serialized).not.toContain('</script>')
    expect(JSON.parse(serialized)).toEqual({ name: '</script><script>alert(1)</script>' })
  })

  it('leaves no hand-written JSON-LD in the page sources', () => {
    for (const file of ['app/layout.tsx', 'app/page.tsx']) {
      const source = fs.readFileSync(path.join(webRoot, file), 'utf8')
      expect(source).toContain('application/ld+json')
      expect(source).toContain('serializeJsonLd(')
    }
    expect(fs.readFileSync(path.join(webRoot, 'app/page.tsx'), 'utf8')).toContain(
      'SOFTWARE_APPLICATION_SCHEMA',
    )
    expect(fs.readFileSync(path.join(webRoot, 'app/layout.tsx'), 'utf8')).toContain(
      'SITE_STRUCTURED_DATA',
    )
  })
})
