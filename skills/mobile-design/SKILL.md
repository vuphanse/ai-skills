---
name: mobile-design
description: "Use when designing, restyling, polishing, or reviewing mobile app UI — React Native, Expo, or native iOS/Android screens — in any phrasing ('this screen looks unpolished', 'design the list screen', 'make the phone app easier to scan', 'fix the visual hierarchy') — applying composition craft (one-anchor hierarchy, list anatomy, humanized status and time display) on top of the project's own design tokens. Not for web page layout or non-UI mobile work."
version: 0.2.0
---

# mobile-design

## Intent

Design tokens don't make screens polished; composition does. This skill encodes
the layer between a project's tokens and a finished mobile screen — hierarchy,
list anatomy, grouping, and humanized data display — so that every design,
restyle, or review pass starts from the same checkable rules and iterations
converge instead of regressing. The reference aesthetic is the calm,
monochrome-first, weight-driven style of Threads/Twitter/Airbnb list screens.

## Inputs

- The screen(s) to design, restyle, or review: component/style code paths, a
  screenshot, or a written description.
- The project's design-language doc when one exists (tokens, per-app dials,
  status vocabulary) — optional; for ai-* repos this is
  `docs/shared/DESIGN-LANGUAGE.md`.
- Bundled references, loaded on demand:
  - [references/composition-rules.md](references/composition-rules.md) — the
    43 checkable composition rules (cite them by number).
  - [references/threads-patterns.md](references/threads-patterns.md) — the
    reference aesthetic, with [D] documented-fact vs [O] verify-first tags.
  - [references/screen-recipes.md](references/screen-recipes.md) — anatomy
    recipes per screen type.
  - [references/html-mockup.md](references/html-mockup.md) — how to build and
    show the browser mockup for the consult step.

## Preconditions

- You know which framework renders the screen (React Native/Expo vs native) —
  styling idioms differ (e.g. `StyleSheet.hairlineWidth` for hairlines in RN).
- For a review pass: access to the rendered screen (screenshot) or the style
  code — critiquing from memory of a screen is guessing.

## Procedure

1. **Adapt.** Find and read the project's design-language doc before touching
   any style: search `docs/` for design-language / design-system / tokens
   files (ai-* repos: `docs/shared/DESIGN-LANGUAGE.md`). Extract the token
   names, the per-app dials (radius, fonts, themes, elevation), and the status
   vocabulary. If the project has no such doc, use the defaults named in
   [references/composition-rules.md](references/composition-rules.md) and tell
   the user the project lacks one.
2. **Intent inventory.** Write one sentence: "this screen's job is ___". List
   every element on the screen and rank each one: **anchor** (what the user
   scans by), **support** (secondary info), or **metadata** (timestamps, ids,
   counts). Exactly one anchor per row and one focal region per screen; an
   element you can't rank gets cut.
3. **Compose.** Pick the recipe in
   [references/screen-recipes.md](references/screen-recipes.md) that matches
   the screen's job (feed/list, detail fact sheet, timeline, settings,
   empty/loading) and apply
   [references/composition-rules.md](references/composition-rules.md). The
   defaults that answer most questions: flat hairline rows for scannable
   collections — a card must earn its border; hierarchy via weight + muted
   color before size; monochrome-first with chroma reserved for status and
   primary actions; group by the subtlest sufficient device (space →
   background shift → hairline → box).
4. **Humanize the data.** Every enum passes a display map — never raw machine
   text like `active→failed` or `awaiting_input`. Times use the relative
   ladder (just now / 12m ago / 5h ago / yesterday / Jun 3). Durations coarsen
   as they grow ("3d 4h", never "76:12:33") and clamp impossible values to
   "—". Errors say what happened + what to do next; codes live behind a
   details affordance. Empty states get a glyph, one line, and the action
   that fills them.
5. **Self-critique gate.** Run the checklist below against the result BEFORE
   presenting it. Fix every violation first; if you deliberately keep one,
   say so and why. A design pass that skips the gate is not done.
6. **Mockup consult.** Design is visual — the user approves a look, not a
   token list. After the gate passes and before writing final screen code:
   for a full-screen design or redesign, build the browser mockup
   automatically; for a small tweak (one row, one element, one color), offer
   it first — it costs tokens and a round-trip. Build per
   [references/html-mockup.md](references/html-mockup.md): one self-contained
   HTML file, two phone-width frames side by side (light and dark), project
   tokens inlined as CSS custom properties — then open it in the user's live
   browser and iterate on their feedback until they approve the look. Only
   then produce the final code or spec. The mockup is a directional preview,
   not pixel truth: fonts, rendering, and platform chrome differ on device —
   final verification happens on the simulator or phone. In a headless or
   one-reply run (nobody can look at a browser), skip the build and note that
   an HTML mockup can be produced on request; on pure review passes, skip it
   entirely.

The checklist (gate):

- Squint test: exactly one anchor per row and one focal region per screen
  survive a blur.
- Type budget: ≤3 font weights, ≤3 text-color ranks, every size on the
  project's type scale.
- Each identity appears once — no `name · name` duplication in one row.
- One grouping device per boundary; every container earns its border (a lone
  text line in a rounded shadowed box is decoration, not grouping).
- Chroma budget: brand accent + status colors only. Status is always color +
  a non-color cue (label, dot, glyph) — never color alone.
- No raw machine text: enums display-mapped, ids truncated (middle-truncate
  when the tail matters), durations clamped, unknown values get a designed
  fallback.
- Spacing: within-group gap < between-group gap; every value on the spacing
  scale.
- One shared leading text column; icons/avatars in a fixed gutter; no ragged
  left edges.
- Touch targets ≥44×44pt; UI text ≥11pt; content inset ≥16pt from screen
  edges.
- Empty and loading states designed, never blank frames.

## Output

- **Design/restyle pass:** styled screen code (or a written screen spec) that
  passes the checklist and — in interactive runs — matches the mockup the
  user approved, plus a one-line rationale for each major choice (anchor,
  list style, status treatment).
- **Review pass:** violations ranked by severity, each citing the rule it
  breaks (rule number from
  [references/composition-rules.md](references/composition-rules.md)) and a
  concrete fix.

## Examples

A real before/after from the ai-xavier phone home screen ("Needs you" list).

**Input (unpolished):** each session is a white rounded card with a shadow;
the title line reads `ai-xavier · ai-xavier master` — one workspace name
rendered three times in three styles; status is plain prose ("Waiting on your
answer · 9h 30m") with only "Failed" colored; another row shows the duration
`495554h 18m`; every card carries equal weight.

**Output (applying this skill with the project's Creed tokens):** a flat row
with an inset hairline separator instead of a card. A 3pt provider spine in
the provider color at the leading edge. One anchor: the workspace name,
semibold, full-contrast `fg`, rendered once. Second line: branch in mono
`fg-muted`, a mid-dot, then a 6pt status dot + status label in the status ink
(gold "Waiting", red "Failed", green "Done"). Relative time ("9h ago",
clamped ladder — the absurd `495554h` renders as "—") right-aligned in
`fg-dim`. Row height 56pt, content inset 16pt. Attention states read loudest;
"Done" rows sit quiet.

## Anti-patterns

- Boxing every list item in a card "for polish" — cards cost density; a
  scannable homogeneous collection wants flat hairline rows.
- Emphasizing by adding (bigger, bolder, more color) instead of muting the
  competitors of the thing that matters.
- Rendering state-machine values (`active→failed`), full UUIDs, or unclamped
  durations to users.
- Restyling without reading the project's design-language doc first —
  inventing token values a doc already defines.
- Presenting a design that has not been run through the checklist gate.
- Writing final screen code for a full-screen pass without the mockup
  consult — the user approves a look they can see, not a prose token list.
- Treating the HTML mockup as pixel truth — it previews composition and
  color, not device rendering; verify on simulator/device before calling the
  screen done.
- Applying this skill to web page layout or to non-UI mobile work (push
  notifications, storage, business logic) — it is for composing mobile
  screens.
