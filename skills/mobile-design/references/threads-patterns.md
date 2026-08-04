# threads-patterns — the reference aesthetic

Concrete patterns from Threads/Twitter/Airbnb list screens: the calm,
monochrome-first, weight-driven style this skill steers toward. Tags:
**[D]** = documented in a published source — safe to apply as a fixed rule;
**[O]** = community-observed — treat as a verify-against-current-screenshot
check, never a hard constant.

## 1. Type System

- **One family, system-native.** SF Pro/system stack for all UI text; brand font logo-only. Zero custom display fonts inside the feed. [O/D]
- **Hierarchy by weight and gray, not size.** Username/timestamp/body ~same size (~15pt): username semibold near-black, body regular near-black, metadata regular mid-gray. [D]
- **iOS anchor sizes.** 17pt list titles, 15pt secondary, 13pt caption, 11pt tab labels, 34pt→17pt large title collapse. Feed lives in the 13–17pt band. [D]
- **Generous line-height (~1.35–1.4), tight paragraph gaps (~half line).** Twitter 2021 redesign rationale. [D/O]
- **The single loud moment.** At most one typographically loud element per screen; it must be the identity/trust anchor (Airbnb's 64px rating number pattern). [D]

## 2. Feed Row Anatomy

- **Two-column grid: fixed rail + flexible content.** 48px avatar/threadline column, minmax(0,1fr) content; 36px circular avatar, 4px top pad. Spacing from container sizing, not gaps. [D — Ahmad Shadeed CSS inspection]
- **Row structure:** 21px username line, 19px secondary, max-content body + action bar; avatar spans header rows. [D]
- **Everything left-aligns to one axis.** Content never wraps under the avatar; rail stays empty below avatar except the reply thread-line SVG. [D]
- **Action row: icon-first, ghost counts.** like → reply → repost → share; ~20–24px outline monochrome icons, wide spacing; counts small gray; zero-counts omitted; ≥44pt targets. [D order, O sizing]
- **Separators: full-bleed hairline or nothing — never a boxed card per post.** [D Twitter, O Threads]
- **Timestamp + overflow pinned right;** left edge purely identity + content. [O]

## 3. Color Discipline

- **Monochrome is the brand** — deliberate "confidence of black and white" decision (Meta brand design director interview). [D]
- **Palette ≈ 5 neutrals + exactly one hue.** Twitter template: #0F1419 text, #536471 secondary, #EFF3F4 hairline, #F7F9F9 surface, white + #1D9BF0. Airbnb same shape with #FF385C accent "reserved exclusively for primary actions". [D]
- **Color = state change or trust signal only.** Red liked heart, red activity dot, blue verified badge — nothing decorative gets a hue. [D/O]
- **Pressed/disabled without color:** opacity dimming (~40–60% flash), light-gray disabled, filled-vs-outline tab states. [D convention, O specifics]
- **Dark mode is pure inversion** (AMOLED black), same single-accent discipline. [D]

## 4. Chrome Minimalism

- **Icon-only tab bar, no labels;** active = filled black, inactive = gray outline. [D count, O styling]
- **Tab bar hides on scroll-down, returns on scroll-up.** [D]
- **No persistent header weight;** small centered logo or large-title-collapse with blur/fade edge, not a solid bar. [D pattern]
- **Compose is a modal sheet, not a screen** — the feed stays the single "place". [D]
- **De-clutter as strategy:** fewer dividers, fewer gray panels, more whitespace, higher-contrast text — remove containers until only content and hairlines remain. [D]

## 5. Micro-Details

- **Radii ladder: circle / pill / soft-rect.** Avatars circles; buttons/chips pills; media ~8–12px; sheets ~12–20px. [D Airbnb, O Threads]
- **Primary button = solid black pill, inverse text; secondary = 1px gray border, near-black text; same shape, fill flips. One solid button per screen.** [O]
- **Media in rows:** rounded ~8–12px, pinned to content column left edge, no border/shadow. [O]
- **One structural ornament budget, zero decorative** (the reply thread-line is functional). [D]
- **Empty states: sparse, centered, gray text, optional single quiet action; no illustrations, no color. Loading = quiet monochrome spinner.** [D existence, O treatment]
- **Iterate the feel:** "Code wins arguments"; activity feed rebuilt 3×; polish budget goes to haptics/springs on an otherwise quiet UI. [D]

## Why (published rationale)

- Text-first confidence (black/white = text, vs Instagram's photo gradient). [D]
- Monochrome reduces cognitive load, creates calm; typography and content carry attention. [D]
- Content breathes when chrome retreats (Airbnb one-accent, Twitter de-clutter, Threads hiding tab bar). [D]
- Scope discipline enables visual discipline (fewer features = fewer competing elements). [D]

## Sources

- ishadeed.com/article/threads-app-css/ (grid anatomy, 48px rail, 36px avatar, thread-line)
- itsnicethat.com Threads branding interview (black/white rationale)
- engineering.fb.com Threads inside story (scope restraint, code wins arguments)
- 9to5google.com Threads Android review (tabs, action order, AMOLED)
- threads.com/@mergesort post (tab bar scroll-hide)
- TechCrunch + Slate on Twitter 2021 Chirp redesign (divider removal, whitespace)
- usbrandcolors.com Twitter palette
- superdesign.dev Airbnb design system breakdown (one accent, radii ladder, single loud moment)
- learnui.design iOS design guidelines (type scale, 44pt targets)
- raw.studio Threads UX/UI analysis; techwiser.com Threads symbols; nicelydone.club Threads catalog (219 screens, 13 empty states); Figma Threads UI kit
- decode.agency + Shutterstock monochrome analyses (cognitive load)

## Gaps

Exact Threads type sizes/radii/pressed opacities unpublished — encode [O] items as "verify against a current screenshot" checks, not hard constants. [D] items (48px rail, 36px avatar, one-accent palette, icon-only hiding tab bar, hairline-or-nothing) safe as fixed rules.
