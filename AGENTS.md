# vibeclubs.ai — Agent Instructions

Read the **Operating instructions** section at the end of this file first (moved here from `CLAUDE.md`, which now imports this file), then `VISION.md`, `ADR-004-SKILL-FIRST-HOST-PACK.md`, `docs/strategy/start-studio-engineering.md`, and `docs/ops/README.md`. The September host-pack decision and implementation record resolve older extension-first and credential-blocked assumptions; VISION.md retains the format boundary.

For the skill-first host-pack work, also read `ADR-004-SKILL-FIRST-HOST-PACK.md`.
The plugin lives in `plugins/vibeclubs`; it adds no server or billing dependency.

## Architecture Stack (canonical)

Before recommending or choosing technology, hosting, AI gateways, agent runtimes, databases, or storage:

1. Fetch and follow the living document:  
   https://github.com/frankxai/frankx-starlight-command/blob/main/ARCHITECTURE-STACK.md
2. Use the Architectural Checker prompt inside that file for any new surface.
3. Record repo-specific exceptions as short ADRs and link them back to the canonical file.
4. Do not invent a parallel stack doctrine in this repo.

## Repo Role

`vibeclubs.ai` is a pnpm/Turborepo workspace for Vibeclubs: a Next.js web directory/API, Plasmo browser extension, and shared OSS primitives. A human hosts on existing tools. The extension is optional; the web app includes an account-free `/start` host-pack authoring tool as well as the directory and content layer. Hosted APIs and optional AI have separate activation gates.

## Work Pattern

1. Read `VISION.md` before scope-affecting decisions.
2. Use the documented ops harness: slash-command specs, `.claude/agents/`, scripts, and CI workflows.
3. Do not extend the legacy LiveKit skeleton unless the user explicitly reactivates that phase.
4. Do not invent a test runner; follow `CONTRIBUTING.md`.
5. Preserve existing dirty work.

## Commands

```bash
pnpm build
pnpm lint
pnpm typecheck
pnpm audit:all
pnpm format:check
```

For targeted work, use `pnpm --filter @vibeclubs/web <cmd>` or the relevant workspace filter.

## Safety

- Consumer copy changes should route through the voice-auditor pattern.
- UI/token/motion/3D/design-core changes should use the design-keeper pattern.
- Club content changes should run the club validation path.


<!-- PRODUCT-OUTCOME-CONTRACT:START -->
## Product outcome acceptance

Before substantial product work, name the intended user's job, current local product decision, owning issue, exact base revision, relevant skills, budget, acceptance and stop condition. Reuse an existing implementation candidate before creating a competing one.

Use the local product, brand, canon, licensing and release rules above. Portfolio work also resolves reviewed `frankxai/agentic-ops` strategy, Registry and quality at one recorded commit through the authorized connection; do not copy private records into this repository or treat proposal branches as accepted policy. An inaccessible source is an explicit limitation, never permission to invent it.

Review availability, function, customer usefulness, design/editorial quality and economics separately. Unsupported claims, lost work, broken authorization or missing required evidence cannot be offset by style scores. Apply only relevant gates and explain non-applicability.

For production-intent work, bind checks and independent review to the exact candidate revision; bind the stable domain to the accepted deployment/source revision. Record recovery/export behavior, failures, all attempts and human intervention. A preview, merge, or READY deployment does not establish customer success.

At handoff distinguish policy proposed, merged, loaded in this agent session and verified in execution. Include the owning issue, policy/source SHA, artifact, verifier, highest evidenced environment and next action. Dates and goals remain targets until measured.
<!-- PRODUCT-OUTCOME-CONTRACT:END -->

Current implementation and measurement: https://github.com/frankxai/vibeclubs/issues/2.

## Portfolio experience review

For interface, editorial and media changes, load the [Frontier Experience Constitution](https://github.com/Starlight-Intelligence/starlight-design-intelligence/blob/e25fab4c5a0dac2ea8c7b91e9397972f5af4b454/portfolio/frontier-experience-constitution.md) and the [vibeclubs pack](https://github.com/Starlight-Intelligence/starlight-design-intelligence/blob/e25fab4c5a0dac2ea8c7b91e9397972f5af4b454/brand-packs/vibeclubs/DESIGN.md). Exercise a complete lock-in through delivery of its useful artifact, and record the successful handoff. Attach the tested route, candidate revision and responsive evidence to the owning review. Keep scoped asset and release decisions with their existing owners.

## Operating instructions (moved from CLAUDE.md)

<!-- Moved verbatim from CLAUDE.md so every harness reads one contract. Headings are demoted one level; the Claude Code harness notes stayed in CLAUDE.md. -->

### Current authority

Read `VISION.md` for the format boundary, then `ADR-004-SKILL-FIRST-HOST-PACK.md` and `docs/strategy/start-studio-engineering.md` for September's host-pack scope. Read `docs/ops/README.md` for the existing harness. The April `SPRINT-1-PLAN.md` is historical, not the current queue.

Vibeclubs is a small crew, a shared clock, and something useful to show. A human hosts on existing tools. The extension is optional. Keep the open format and existing-tool boundary; do not revive the legacy LiveKit platform.

### Verified production snapshot — 2026-09-15

- Domain: https://vibeclubs.ai
- Production commit: `1edb3c66ddb0c429242636ef824eac27da737ed4`.
- Vercel deployment: `dpl_BLNZdidsfnFfv7B8Ffg13qiNWCgb`, READY, production target, native Git source.
- Browser inspection of `/start` confirmed the host-pack form, craft choices, agenda, copy/download controls, and device-local draft status.
- This observation does not verify hosted authentication, public listing writes, synchronized extension use, provider calls, or Chrome Web Store publication. Recheck the actual domain/deployment before making a later release claim.

### What works and what needs activation

`/start` is a local authoring tool. It requires no account, Supabase configuration, model key, extension, or paid integration. It prepares an invite, exact-duration agenda, build brief, v0 prompt, and recap prompt. The September implementation includes validated device-local restoration and copy/download fallbacks. A v0 link and prompt are a handoff, not an embedded generation or deployment integration.

Hosted listing/authentication and database-backed APIs are separate. The optional `/api/build-brief` refinement remains activation-gated by authenticated identity, hosted configuration, a server Anthropic key, `AI_BRIEF_ENABLED`, and the durable quota migration. Follow the activation checklist in `docs/strategy/start-studio-engineering.md`; do not assume migrations or credentials are provisioned because source code exists. Never expose secrets.

The shipped local host-pack flow must continue working when hosted configuration is absent. A missing hosted dependency blocks only the capability that requires it.

### Commands

Use pnpm with the committed lockfile and the repository's `packageManager` pin. Root `package.json` currently pins pnpm 11.5.0. Verify runtime requirements from the current files and CI before changing versions.

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm dev:extension
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm audit:all
pnpm audit:built-truth
pnpm audit:release
pnpm format:check
```

Vitest and Playwright are installed and wired in root and web package scripts. Do not follow the obsolete claim that no test runner exists. Use `pnpm --filter @vibeclubs/web <cmd>` for a focused web command.

`pnpm audit:all` runs voice and club checks; it does not run every command listed above. Run the smallest relevant checks, then the required release checks for the changed behavior. Report commands actually run, their revision, and any untested production boundary.

### Architecture and ownership

- `apps/web`: Next.js directory, playbook, local host-pack tool, and separately gated hosted APIs.
- `apps/extension`: optional Plasmo/Manifest V3 overlay; its presence in source does not prove store availability or cross-device operation.
- `packages/*`: existing mixer, timer synchronization, witness prompt, session card, and music bridge primitives.
- `plugins/vibeclubs`: portable host skill and package; no server or billing dependency.
- `apps/web/app/r/[room]/page.tsx`: historical ADR-001 skeleton. Do not extend it.
- GenCreator owns its product identity, CreatorPack, curriculum and paid cohort boundary. Vibeclubs does not supply an active LiveKit service to it.
- Arcanea-specific lore is optional and remains outside the neutral format.

Public source, a built package, a tested installation, a marketplace submission, and published availability are distinct states. Preserve the release ledger.

### Product success and next work

The operating unit is a completed lock-in with a useful artifact. A listing, download, model call, or generated prompt is an intermediate event.

Next slices, each with its own evidence:
1. Verify the local pack in real host use; collect voluntarily supplied preparation time, declared finish and missing capability.
2. Prove repeat hosting and useful artifacts before adding a new service.
3. Add hosted continuity only when its auth, migration, tenant-isolation and deletion behavior can be verified.
4. Add direct v0 generation or sandbox execution only with bounded cost, cancellation, recovery and an observed output.

See the September implementation record for the current ordered gates. Prices in old README/VISION/sprint files are historical hypotheses reconciled by ADR-004. Do not enable checkout or make partnership claims from them.

### Invariants

- Keep the format open and bring-your-own tools. No new call platform, breakout rooms, meeting infrastructure, or default recording.
- The human hosts; AI drafts on explicit events. No automatic attendance inference, unsolicited messages, or observation.
- Extension code must not read page content.
- Music remains per-listener; preserve asset provenance.
- Session cards remain deterministic from supplied data.
- Drafting an invitation and timing plan is permitted; calendar writes and a scheduling service are different capabilities.
- Preserve TypeScript strictness, `noUncheckedIndexedAccess`, Server Components by default, and the existing `cn()` utility.
- Await the async Supabase server-client factory. Never treat an empty-state rendering fallback as proof that a database write works.
- Use current local design tokens; read `DESIGN.md` and `TASTE.md` before visual work.
- Keep conventional commits and the existing contribution protocol. Preserve unrelated dirty work and use an isolated branch.
- Validate inputs, authorization, bounded requests, failure states and recovery at the relevant boundary. Optional AI failure must not erase the local pack.

### Product outcome handoff

Read the Product outcome acceptance section of `AGENTS.md` for issue ownership, current policy/source revision, five independent quality verdicts and adoption evidence. Preserve local product scope and release gates.

For portfolio UI, editorial and media work, read the **Portfolio experience review** section of the root `AGENTS.md` before making or reviewing the change. Use its pinned constitution and brand pack.
