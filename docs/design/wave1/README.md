# Wave 1: vibeclubs.ai ritual timeline

Author: OpenCode (DeepSeek V4.1 Flash), 2026-11-28
Branch: `agent/opencode/ritual-timeline` from `origin/main` (`b64d33d`)
Surface: homepage, the "Product truth" card

## What changed

The card listed five stages as text only, on a page with no counted visual element. It now opens
with one timeline drawn from the same `flow` array: the five stages on a single line, each with its
number and title, and two marks the product itself names — the ship checkpoint on stage four and the
recap card on stage five.

This is deliberately **not** another dot-rail per row: it is one figure that shows the ritual's shape,
including where the artifact enters and where the proof leaves. The ordered list beneath it keeps
every number, title and description, so the figure is `aria-hidden` with a text equivalent.

On a phone the timeline is hidden rather than crushed; the list is the phone's presentation.

## Measured

| | before | after |
|---|---|---|
| words | 375 | 375 |
| visual elements | 0 | 1 |

One element, not five. The honest reading: this page is a short landing page whose value is the
shape of the ritual, and a single figure that shows it is better design than five decorative
per-row marks. The ratio moves from "no visuals" to 375 words per visual, which is a real but small
change; the next pass on this surface would draw the recap card itself from `RitualProof` data.

## Gates

- `tsc --noEmit` in `apps/web`
- captures at 1440, 768 and 390 in `docs/design/wave1`
