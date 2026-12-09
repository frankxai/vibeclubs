/**
 * Structured data for the public site.
 *
 * Everything here has to be true on the rendered page. There is no price,
 * address, telephone, social profile or founder claim unless the site itself
 * states it. When a field cannot be backed by the site, it is left out instead
 * of being guessed.
 *
 * `Organization` and `WebSite` describe the site and are emitted from the root
 * layout, so every route carries them. `SoftwareApplication` describes the
 * product and stays with the landing page that sells it.
 */

export const SITE_URL = 'https://vibeclubs.ai'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

/** The only price the site states: the open format is free. */
export const SOFTWARE_APPLICATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Vibeclubs',
  url: SITE_URL,
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Web, Chrome',
  description: 'An open focused-work ritual with a shared timer, ship checkpoint, and recap card.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  codeRepository: 'https://github.com/frankxai/vibeclubs',
} as const

/**
 * The site names itself "Vibeclubs" and lives at https://vibeclubs.ai.
 *
 * No `logo`: the repository ships only `app/icon.svg`, a 32x32 gradient mark.
 * Search engines require a raster brand asset, so a `/logo.png` has to be
 * designed before this field can carry a real value.
 *
 * No `sameAs`: no social or professional profile is linked from the site.
 * `@vibeclubsai` appears only as an OG/Twitter card handle in metadata and has
 * not been verified as a live account.
 *
 * No `founder`/`Person`: the site names no founder or owner. The footer reads
 * "© 2026 Frank Riemer · Starlight Intelligence" and `layout.tsx` sets
 * `authors`/`creator` to Frank Riemer for page metadata. A copyright line and
 * author metadata are not a founder claim about Vibeclubs, so no Person node is
 * emitted. Flip this once the site states the role in its own words.
 */
export const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Vibeclubs',
  url: SITE_URL,
} as const

export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Vibeclubs',
  url: SITE_URL,
  publisher: { '@id': ORGANIZATION_ID },
} as const

/** Site-level entities, emitted once from the root layout. */
export const SITE_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA],
} as const

/**
 * Serialises a payload for inline `<script type="application/ld+json">`.
 * Escapes `<` so a value can never close the script element early.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
