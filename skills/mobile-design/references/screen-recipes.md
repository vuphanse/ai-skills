# screen-recipes — anatomy per screen type

Version 0.1.0 · Last reviewed: 2026-07-14 (rule numbers cite
composition-rules.md; numeric values are design constants, re-checked at
each review).

Pick the recipe matching the screen's job, then apply composition-rules.md.
Token names are semantic (fg / fg-muted / fg-dim, hairline, status inks);
map them to the project's design doc during the Adapt step.

Recipes:

1. [Feed / scannable list](#1-feed--scannable-list-sessions-notifications-results)
2. [Detail / fact sheet](#2-detail--fact-sheet-session-detail-item-detail)
3. [Activity timeline / event feed](#3-activity-timeline--event-feed)
4. [Settings / menu list](#4-settings--menu-list)
5. [Empty / loading states](#5-empty--loading-states)

## 1. Feed / scannable list (sessions, notifications, results)

**Job:** scan many homogeneous items; spot the one that needs you.

```
│▌ WorkspaceName                        7h ago │  ▌ = identity spine, 3pt (optional)
│▌ branch · ● Failed                           │  anchor: name — semibold, fg
├——————————— hairline, inset ————————————————─┤  metadata: mono fg-muted / fg-dim
```

- Flat full-bleed rows with hairline separators inset to the text column —
  no cards (rules 21–23, 26).
- One anchor per row: the identity the user scans by (rule 3). Everything
  else muted (rule 4).
- Status: dot + status-ink label (rules 30–31); attention states loudest,
  terminal states quiet (rule 32).
- Trailing edge: relative time in fg-dim (rule 33); chevron only when the
  row navigates (rule 16).
- Row ≥56pt tall, content inset 16pt, 6–10 rows visible per screen.

**Don't:** box rows in cards; repeat the identity at two sizes in one row;
color a whole row by its status.

## 2. Detail / fact sheet (session detail, item detail)

**Job:** confirm identity, read a handful of facts, act.

```
KICKER (repo — sm, uppercase, fg-muted)
Title (branch — xl, bold, fg)            ← the screen's one loud moment
● Failed · 7h ago (status ink + fg-dim)
──────────────────────────────
Agent               claude               ← label fg-muted sm; value fg,
Workflow            quick-task             mono when it is data
```

- Hero block: kicker + title + status line. The title appears exactly once —
  facts never repeat it.
- Facts as an inset-grouped section (rule 14): label muted and small, value
  wins (rule 6); values in mono when they are data (rule 11).
- Actions in a distinct row; at most one primary.
- The first viewport should hold hero + facts + the start of activity — no
  dead half-screen.

**Don't:** repeat the title among the facts; label things the format already
says (rule 5).

## 3. Activity timeline / event feed

**Job:** what happened, newest first, in human words.

```
7h ago   Session failed while configuring the Xcode project
8h ago   Resumed after your answer
```

- Time in a fixed-width leading column (mono, fg-dim) or trailing — one
  convention per screen (rule 41).
- The event sentence is the anchor; every event passes a display map —
  never `active→failed` (rule 29).
- Collapse runs of identical transitions into one entry.
- An optional dot-and-line rail is the screen's single structural ornament
  (threads-patterns §5).

**Don't:** dump raw state pairs; second-precision timestamps; a card per
event.

## 4. Settings / menu list

**Job:** find a control fast.

- Inset-grouped sections; section headers small, uppercase, fg-muted
  (rules 9, 14).
- One line per row. Chevron = navigates; switch = toggles; checkmark =
  selects (rule 16).
- Destructive actions in the failed/danger ink, grouped last.

**Don't:** paragraph-length explanations inside rows; mixing a toggle and
navigation in one row without distinct cues.

## 5. Empty / loading states

**Job:** orient the user; never dead-end them.

- Empty: centered, sparse — a quiet glyph, one-line explanation, and the
  action that fills the state ("No sessions yet — pair a host to begin")
  (rule 37). Glyph and copy stay muted and monochrome (threads-patterns §5).
- The CTA is the only element allowed chroma: either the app accent as the
  screen's one primary button, or a quiet bordered monochrome button — never
  loud color and loud size together. Decorative color stays at zero either
  way.
- Loading: a small monochrome spinner, or a skeleton that matches the final
  layout. No branded theatrics.

**Don't:** a bare "No data"; a blank list frame; colorful illustration
empty states in a calm monochrome app.
