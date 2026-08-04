# html-mockup — the browser consult recipe

Version 0.1.0 · Last reviewed: 2026-07-14.

How to build and show the mockup for the Procedure's consult step. The goal:
the user approves a *look* in a live browser before any screen code is
written.

## When

- **Full-screen design or redesign:** build automatically — no need to ask.
- **Small tweak** (one row, one element, one color): offer first; a mockup
  costs tokens and a round-trip the tweak may not deserve.
- **Pure review pass:** skip — the deliverable is ranked findings, not a look.
- **Headless / one-reply run:** skip the build (nobody can open a browser);
  state that an HTML mockup can be produced on request.

## Build

One self-contained HTML file — inline CSS only, no external fonts, scripts,
or images. Write it to the session scratchpad (or the project's tmp dir),
never into the app source tree; it is a throwaway consult artifact, not a
deliverable.

Show **two phone-width frames side by side: light and dark**. Both themes
ship; a broken dark variant caught here is a device round-trip saved.

Skeleton to adapt:

```html
<style>
  body { display: flex; gap: 40px; justify-content: center;
         background: #888; font-family: -apple-system, system-ui, sans-serif;
         padding: 40px; }
  .phone { width: 390px; height: 844px; border-radius: 40px;
           overflow: hidden auto; }
  /* one class per scheme; values come from the PROJECT's tokens */
  .light { --bg:#faf8f6; --surface:#fff; --fg:#2a2420; --fg-muted:#8a817a;
           --fg-dim:#b0a89f; --hairline:#ece7e2; --accent:#ff8163; }
  .dark  { --bg:#17120e; --surface:#221b14; --fg:#f4efe9; --fg-muted:#a99f95;
           --fg-dim:#766d63; --hairline:#2a2119; --accent:#ff8163; }
  .phone { background: var(--bg); color: var(--fg); }
  .row { display: flex; padding: 12px 16px; min-height: 56px;
         border-bottom: 1px solid var(--hairline); }
</style>
<div class="phone light"><!-- screen at real proportions --></div>
<div class="phone dark"><!-- same screen, dark tokens --></div>
```

Rules while building:

- Map the **project's** tokens into the CSS custom properties during the
  Adapt step — never restyle with invented values the mockup then
  contradicts.
- Render real-shaped data (plausible names, branches, times), including one
  attention state and one quiet state, so hierarchy judgments are honest.
- Keep proportions device-true (390×844 frame, 16px insets, real row
  heights) — the composition is what is being approved.

## Show and iterate

```bash
open <file>.html        # macOS; xdg-open on Linux
```

If the harness provides a hosted-preview/artifact tool, that is an
acceptable alternative to a local file — same content rules.

Loop: user reacts → edit the same file → user reloads. Repeat until they
approve the look; that approval is the green light for final screen code.

## Caveat

The mockup is a **directional preview, not pixel truth**: web font metrics,
rendering, safe-area chrome, and Dynamic Type all differ on device. It
answers "is this the right composition, hierarchy, and color?" — never "is
this screen done?". Final verification happens on the simulator or the
phone.
