# DESIGN.md — the contract for building with this design system

Read this file fully before writing any UI. It is short on purpose.

## What this is

A design system for marketing sites and light web apps. Look: neutral surfaces, translucent
hairline borders, no accent colour (ink on white), Inter, layered soft shadows, calm motion. It combines
the card patterns of designbookmark.com, the surface/shadow ladder, size system and Base UI components of
fluidfunctionalism.com, the colour-variable architecture of uberdesigner.ai/library and the light palette of awwwards.com/directory.

Stack: Next.js (App Router), React, Tailwind CSS v4, Base UI, `motion`.

## Also read

- `LAYOUT.md` — desktop grid and breakpoints (app shell like DesignBookmark, or marketing container).
- `CONTROLS.md` — how inspector controls behave (segmented, number field, alignment, search). Figma-style.

## Layers (use the highest one that fits)

1. **Blocks** — whole page sections taking plain data. `src/design-system/blocks.tsx`.
   Build pages from these first. See `COMPONENTS.md` and `RECIPES.md`.
2. **Components** — controls and widgets in `src/components/ui/*` (Button, Input, Dialog,
   Tabs, Select …). Use them for anything interactive. Never rebuild one by hand.
3. **Tokens** — CSS variables in `tokens.css`, exposed as Tailwind utilities. Use them for
   any custom layout glue.

If a page needs something no block covers, compose it from components + tokens inside a
`<Section>`. Do not write a new bespoke section style.

## Setup in a page or layout

- Wrap the route in an element with `className="ds"` (or put it on `<html>` in a fresh site).
- Import `@/design-system/tokens.css` once in that layout.
- Theme is `data-theme="dark"` on `<html>`; default is the visitor's system choice.
- Root layout must render `<FluidRoot>` (providers for shape, size, icons, motion).

## Hard rules

1. **No raw values.** No hex/rgb, no `px` font sizes, no custom `box-shadow`, no `border-radius`
   numbers. Use tokens (below). If a value is missing, add a token to `tokens.css` first.
2. **Colour comes from roles, not hues.** `text-foreground`, `text-muted-foreground`,
   `bg-background`, `bg-card`, `bg-secondary`, `border-border`. Never `text-gray-500`, `bg-white`.
3. **No accent colour.** The system is ink on neutral surfaces; emphasis comes from weight, contrast and
   depth, not hue. Focus ring, selected state, switch track and slider progress are the ink
   (`--text-primary`); the only hues are status colours: `negative`, `positive`, `warning`. Informational
   messages are neutral. Do not add a brand colour; if a project needs one, add it as a new layer-1 role in
   `tokens.css` and mirror it in dark mode, never as a one-off value in a component.
4. **Depth = surface step + shadow step of the same number.** `bg-surface-3 shadow-surface-3`.
   Page is `background`; cards `bg-card` or surface-2; popovers/menus surface-4+;
   modals surface-6+. Never stack the same step on itself.
5. **Borders are hairlines.** `border border-border` (1px, translucent). Stronger: `border-border-strong`.
6. **Type via classes.** Page headings `ds-hero` (1 per page), `ds-h2`, `ds-h3`; copy `ds-lead`,
   `ds-body`, `ds-small`; labels `ds-eyebrow`. Inside dense UI use `text-[length:var(--fs-body)]`
   family. Max two font weights on a screen: 400/500 for text, 600 for headings.
7. **Sentence case** everywhere. No ALL CAPS, no Title Case Buttons. No emoji as icons.
8. **Icons** are Tabler Icons (MIT, tabler.io/icons) on the 24px grid: the **filled** variant where Tabler
   draws one, the outline variant (stroke 2, round caps) where it does not (arrows, `chevron-up/left`,
   `search`, `minus`, text-format glyphs and others). Do not mix in another family. Sizes: 14 (compact
   controls), 16, 18, 20, 24. Colour comes from the text role of the parent, never a hue. In Figma they are
   `Icon/<tabler-name>` components (swap with the Icon property, recolour by the vector fill).
   In code components take icons by role through the icon context (`useIcon("chevron-down")`);
   `FluidRoot` fills all 68 slots from `src/lib/icons-tabler.tsx` (glyph data in `design-system/tabler.ts`).
   Outside components use `DsIcon` (`design-system/icon.tsx`). Catalogue: `/ds/icons`.
   To add a glyph: copy it from `@tabler/icons` (`icons/filled/<name>.svg`, else `icons/outline/<name>.svg`) into
   `tabler.ts`, without the bounding `M0 0h24v24H0z` path, and map it to a slot in `icons-tabler.tsx`.
9. **Interactive = keyboard-reachable** with the global focus ring. Never `outline-none` without
   a replacement. Every icon-only button has `aria-label`.
10. **Motion is short and quiet.** Hover/colour 80ms, menus 160ms, panels 240ms, `ease-out`.
    Animate only `transform` and `opacity` for movement. Respect reduced motion (already global).
    Prefer the Fluid hover highlight for lists/menus; do not add decorative loops or parallax.
11. **Copy is real.** No lorem ipsum, no "Feature one". If the user gave no copy, write short,
    specific placeholder copy about their product and say it is placeholder.
12. **Alt and links.** Informative images need `alt`; decorative `alt=""`. Links look like links.

## Tokens (names only — values live in tokens.css)

| Group | Tokens / Tailwind |
|---|---|
| Text | `foreground`, `muted-foreground`, `faint-foreground` |
| Surfaces | `background`, `card`, `secondary`, `popover`, `surface-1…8` |
| Interaction | `hover`, `active`, `selected`, `tint`, `ring` |
| Lines | `border`, `border-strong`, `input` |
| Status | `destructive` (`--negative`), `success` (`--positive`), `warning`; `info` is neutral ink |
| Shadow | `shadow-surface-1…8` (ring + stacked soft drops; heavier shadow = higher step) |
| Radius | `rounded-sm 4`, `md 6`, `lg 8` (buttons/inputs), `xl 12`, `2xl 16`, `--radius-panel 20` (cards), `--radius-pill` |
| Type scale | site: `ds-hero 60/1`, `ds-h2 36`, `ds-h3 24`, `ds-lead 18`, `ds-body 16`, `ds-small 14`; app: `--fs-title 16`, `--fs-body 13`, `--fs-caption 12`, `--fs-micro 11` |
| Layout | `ds-container` (max 72rem, fluid gutter), `ds-section` (vertical rhythm) |
| Motion | `--dur-fast 80ms`, `--dur-moderate 160ms`, `--dur-slow 240ms`, `--ease-out`, `--ease-in-out` |
| Z | `--z-sticky 30`, `overlay 40`, `modal 50`, `popover 60`, `tooltip 70` |

### Colour variables: two layers

Layer 1 are the **roles**, the only raw colours in the system. Architecture from uberdesigner.ai/library (roles first, one ink
at three opacities); light-mode values from awwwards.com/directory (grey page, white panels, soft `#222` ink, `#ededed` hairline):

| Role | Light | Meaning |
|---|---|---|
| `--bg-primary` / `-secondary` / `-tertiary` | `#f8f8f8` / `#fff` / `#f3f3f3` | page (grey), panel (white), control |
| `--ink-rgb` | `34 34 34` | the ink as an RGB triplet; swaps to `255 255 255` in dark |
| `--text-primary` / `-secondary` / `-tertiary` | ink at 100% / 64% / 36% | `rgb(var(--ink-rgb) / a)` |
| `--stroke-primary` / `-secondary` | `#a7a7a7` / `#ededed` | strong line, hairline |
| `--hover-layer` / `--active-layer` | ink at 5% / 9% | washes |
| `--negative` / `--positive` / `--warning` | `#fa5d29` / `#17784e` / `#b45309` | status |

Light-mode specifics in layer 2: `--selected` `#e6e6e6` (toggle-off, field focus), `--success-wash` `#e0f4d9` and `--warning-wash` `#fff083`
are solid pastel alert fills, `--popover` is white. Panels are white on the grey page, so a card nested in a panel uses `bg-background`
(grey) with the hairline ring.

Layer 2 are the shadcn / Fluid names (`background`, `card`, `muted-foreground`, `border`, `hover`, …); every one is
an alias of a layer-1 role, so components and Tailwind utilities never hold a raw colour. **Dark mode swaps layer 1
only** (`[data-theme="dark"]`), plus the surface ladder; nothing in a component changes. To retheme, edit layer 1.
To add a colour, add a role and alias it, do not hard-code it. Washes are `color-mix` of a role with transparent.
Different personality = change `--radius-*`, or `shape` on `FluidProvider` (rounded / pill / sharp).
Denser UI = `size="compact"` on `FluidProvider`.

## Layout rules

Full numbers in `LAYOUT.md`. Choose **one** layout per page:

- **A. App shell** (directory, catalogue, dashboard): `Shell` + `SidebarNav` + `Panel` + `CardGrid`.
  1440 max, padding 16, gap 8, sidebar 220 from 1024px, panel radius 20 / padding 20, columns follow the
  panel width (1 / 2 / 3 / 4), gap 12 / 24, media 16:10.
- **B. Marketing page**: `Section` + `ds-container` (72rem).

Rules for B:

- Every section is `<Section>`; content lives in `ds-container`. No full-bleed text.
- Max 3 columns of cards at desktop, 1 on phone; grids use `gap-4` (cards) or `gap-x-5 gap-y-8` (media).
- One primary action per section. Primary button = filled, secondary = `tertiary` (outlined).
- Alternate section tone (`base` / `raised`) to separate content; do not use divider lines between
  sections.
- Mobile first: check at 375px. Nav collapses (links hidden under `md`); keep the CTA visible.

## Dark mode

All colours switch via tokens. Do not write `dark:` colour overrides. If a component looks wrong
in dark, the fix is a token, not a `dark:` class.

## Definition of done

- Only blocks, components and token utilities used; grep shows no hex or `px` font sizes added.
- Looks right in light and dark, at 375px and 1280px.
- Keyboard: tab order is sensible, focus ring visible.
- No console errors or hydration warnings.
- Run the `ai-design-check` skill on the result when available.
