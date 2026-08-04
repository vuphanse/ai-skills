# composition-rules — 43 checkable mobile composition rules

Version 0.1.0 · Last reviewed: 2026-07-14 (numeric values here are design
constants from the cited sources, re-checked at each review).

The rule set behind the mobile-design procedure. Cite rules by number in
review passes. Groups: A typographic hierarchy (1–12), B iOS HIG list
essentials (13–20), C cards vs flat rows (21–28), D status/state/time
display (29–37), E cross-cutting (38–43). Token names are semantic
(fg / fg-muted / fg-dim, hairline, accent, status inks) — map them to the
project's design doc during the Adapt step.

## A. Typographic hierarchy (structure without boxes)

1. **Build hierarchy with weight and color before size.** Primary text: regular-to-semibold at full contrast. Secondary text: often the *same size* but a muted color. Reserve size changes for true level changes (screen title vs. content). If a screen varies size where a color/weight change would do, flag it.
2. **Budget: 2–3 font weights and 3 text-color ranks per screen.** Weights: regular (400), medium/semibold (500–600) for emphasis — never below regular in UI text (iOS: no Ultralight/Thin/Light). Colors: primary (full contrast), secondary (muted), tertiary (faint) — every piece of text must map to one of these ranks.
3. **One anchor per row.** Each list row has exactly one visually dominant element (usually the title: semibold, full contrast); everything else in the row is subordinate via smaller size and/or muted color. If two elements in a row share the same size + weight + color, demote one.
4. **De-emphasize to emphasize.** When the key element doesn't stand out, mute its competitors instead of making it bigger or bolder. Adding emphasis everywhere is the classic "everything same weight" failure.
5. **Labels are a last resort** (Refactoring UI). Don't render `Status: running` or `Start time: 09:31` when format and context carry the meaning ("Running", "Started 5m ago", "12 events" not "Events: 12"). Combine label and value into a readable phrase wherever possible.
6. **When labels are unavoidable (fact sheets), the value wins.** Label: smaller, lighter, muted; value: full contrast. A key-value screen where labels and values have equal weight is inverted hierarchy.
7. **Muted metadata pattern.** Timestamps, counts, and identifiers render at footnote/caption size (13pt/11–12pt on iOS, never below 11pt) in the secondary color token — legible, but never competing with the row anchor.
8. **Every font size maps to a named scale step.** Use the platform scale (iOS text styles: 34/28/22/20/17/16/15/13/12/11pt; or M3 roles) — no arbitrary in-between sizes. A screen typically needs only 3–4 steps: one title style, one body/anchor style, one secondary style, one caption style.
9. **Visual hierarchy is not semantic hierarchy.** Section headings on data screens are wayfinding, not content — render them small, uppercase-or-medium-weight, muted, not as the largest text on screen. The data is the star.
10. **Mixed sizes on one line align by baseline, not vertical center.**
11. **Use monospaced (tabular) digits for numbers that update or stack** — durations, counters, timers — so columns don't wobble as values change.
12. **Text on colored/status backgrounds is a tinted shade of that hue, not grey or pure white/black at full blast.**

## B. iOS HIG essentials for list-based apps

13. **Large title on root screens, standard title on pushed screens.** Keep default collapse-on-scroll behavior. Titles concise; never the app name; omit when content's first line already says it.
14. **Match list style to content shape.** Plain list (full-width rows, hairline separators) for homogeneous scannable collections — feeds, session lists. Grouped/inset-grouped (rounded section blocks with headers/footers) for heterogeneous sections — settings, key-value fact sheets. A detail screen mixing facts + timeline can use inset-grouped facts above a plain feed.
15. **Row text stays succinct.** Minimize truncation and wrapping; long content: title in row, full text in detail. Middle-truncate identifiers where the tail matters (UUIDs, paths).
16. **Navigation rows get a disclosure chevron and tap-highlight feedback**; selection rows get a checkmark. Rows that navigate must visibly respond to touch.
17. **Respect safe areas and standard margins.** Content text insets 16pt on iPhone; backgrounds/separators may run full-bleed, text does not.
18. **Touch targets ≥ 44×44pt**, breathing room between adjacent tappables.
19. **Support Dynamic Type and test at large sizes** — reflow without truncation/overlap; scale content more aggressively than chrome.
20. **Group with the subtlest sufficient device, in order: negative space → background shift → separator line → enclosing shape.** Polished apps exhaust earlier options first.

## C. Cards vs. flat rows

21. **Default to flat, full-bleed rows with hairline separators for homogeneous repeating collections.** Reserve cards for heterogeneous or media-rich items where the container genuinely groups multiple content types.
22. **A container must earn its border.** Wrapping a single text line or lone key-value pair in a rounded, bordered, shadowed box is decoration, not grouping.
23. **Cards cost density.** Cards ~3 items/screen; flat rows 6–10. Scanning/monitoring dashboards → cards are the wrong tool.
24. **Card-heavy unpolish markers:** box-in-box nesting; border + shadow + background-delta on the same container (pick one); every card equal weight; text below ~14px to fit the box.
25. **One grouping device per boundary.** Spacing *or* separator *or* background change — never two at once.
26. **Hairline separator craft:** 1 physical pixel (`StyleSheet.hairlineWidth` in RN), low-contrast separator token, inset to align with the text column; drop the line if spacing already separates.
27. **Fewer borders overall:** replace borders with spacing or subtle background shift.
28. **Monochrome-first color budget.** Structure = grey text ramp + whitespace + hairlines; chroma reserved for semantic status and primary actions. Checkable: at most one accent + status colors per screen.

## D. Status, state, and time display

29. **Never render raw machine text.** Every enum passes a display map (`awaiting_input` → "Needs your input"); unknown values get a designed fallback, never the raw string. No full UUIDs as primary content.
30. **Status = color + label, minimum.** Color alone fails WCAG 1.4.1; dot + text label minimum; status color ≥3:1 contrast against background.
31. **Fixed severity palette:** red = failed/needs attention, orange-yellow = warning, green = success/active, blue = in-progress/info, gray = pending/idle/unknown. Map states onto severities; don't invent hues.
32. **Attention hierarchy among statuses.** Action-demanding states loudest; terminal/neutral quiet. "Completed" as loud as "Failed" = mis-weighted. Roll-ups show highest severity.
33. **Relative-time ladder:** <1min "just now"; <1hr "12m ago"; <24h "5h ago"; "yesterday", "3d ago"; ~week+ → absolute "Jun 3"; other year "Jun 3, 2025". Micro formats only in tight rows with full form in a11y label.
34. **Cap and sanitize durations.** Coarser units as magnitude grows ("3d 4h" not "76:12:33"), omit zero units, clamp impossible values to "—". Absurd numbers are a data bug leaking into UI.
35. **Deadline-relevant times stay absolute.**
36. **Errors in plain language:** what happened + what to do next; codes/traces behind a details affordance.
37. **Empty states are designed:** glyph + one-line explanation + filling action. Never bare "No data".

## E. Cross-cutting (Refactoring UI core)

38. **Start with too much whitespace, then remove.**
39. **Constrained non-linear spacing scale;** every margin/padding maps to a step.
40. **Proximity encodes relationship:** within-group gap ≪ between-group gap; uniform gaps = flat hierarchy.
41. **One shared leading text column per screen;** icons/avatars in a fixed gutter; ragged left edges read sloppy.
42. **Don't fill the width for its own sake.**
43. **Squint test as final check:** one anchor per row, one focal region per screen must survive blur.

## Sources

- Refactoring UI (Wathan/Schoger) via sglavoie.com, jacobshannon.com summaries
- Apple HIG: Lists and tables, Navigation bars, Typography, Layout
- Material Design 3 typography roles
- NN/g: card vs list view; error-message guidelines
- IBM Carbon status indicator pattern; GitHub Primer RelativeTime guidelines
- Mobbin status-dot glossary; KoruUX status indicators
- Raw.Studio Threads UX/UI analysis; Stan Vision card best practices; WebDesignerDepot cards-vs-lists
- UX Content Collective error messages
