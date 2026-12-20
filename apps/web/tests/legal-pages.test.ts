import { test, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { metadata as refundMetadata } from '../app/refund/page'

const here = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(here, '..')
const candidates = [webRoot, process.cwd(), path.join(process.cwd(), 'apps/web')]
const read = (rel: string) => {
  for (const root of candidates) {
    const target = path.join(root, rel)
    if (existsSync(target)) return readFileSync(target, 'utf8')
  }
  throw new Error(`file not found: ${rel}`)
}

test('refund page exposes metadata and the no-charge + 30-day policy', () => {
  expect(refundMetadata.title).toBe('Refund policy')
  const refund = read('app/refund/page.tsx')
  expect(refund).toContain('Nothing is charged today')
  expect(refund).toContain('30-day no-questions refund')
  expect(refund).toContain('Frank Riemer')
  expect(refund).toContain('Starlight Intelligence')
  expect(refund).toContain('https://www.frankx.ai/legal/imprint')
})

test('terms, footer and sitemap link the refund policy', () => {
  const terms = read('app/terms/page.tsx')
  expect(terms).toContain('Fees and refunds')
  expect(terms).toContain('href="/refund"')
  const footer = read('components/footer.tsx')
  expect(footer).toContain('href="/refund"')
  const sitemap = read('app/sitemap.ts')
  expect(sitemap).toContain('${SITE}/refund')
})
