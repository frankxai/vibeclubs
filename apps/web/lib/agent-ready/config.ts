import type { SiteConfig } from './index'

/**
 * Site config for agent-ready. Fields marked _generated are seeds from
 * properties.graph.json and the live page. A human owns the summary and the
 * contact; a guessed inbox here becomes a false disclosure on every manifest.
 */
const config: SiteConfig = {
  "id": "vibeclubs",
  "name": "Vibeclubs",
  "canonical": "https://vibeclubs.ai",
  "summary": "A focused-work ritual for crews who make things. Host anywhere, run a shared timer, mark what shipped, and keep a recap card.",
  "summarySource": "measured:meta-description",
  "audience": "agentic developers, open-source users, and internal operators",
  "status": "live",
  "contact": "frank@frankx.ai",
  "contactSource": "measured:mailto",
  "offers": [
    {
      "id": "vibeclubs-host-pack",
      "name": "Vibeclubs host pack",
      "state": "waitlist",
      "priceBand": "unpriced",
      "url": "/#waitlist",
      "note": "UNGATED - no PRODUCT-RELEASE-GATE run. Waitlist only; no checkout."
    }
  ],
  "pages": [],
  "surfaces": {},
  "_generated": {
    "at": "2026-12-09",
    "from": "properties.graph.json + logs/readiness/latest.json",
    "tier": "tier-3",
    "brand": "Tooling",
    "repo": "repos/vibeclubs",
    "readinessPct": 74,
    "readinessGrade": "B",
    "note": "summary, audience and contact are seeds. Replace contact with a real inbox before deploying; a config with an unmonitored address is a disclosure that fails."
  }
}

export default config
