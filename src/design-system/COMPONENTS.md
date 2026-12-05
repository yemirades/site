# COMPONENTS.md — what exists

Pick from this list before building anything. Import paths use the `@/` alias (`src/`).

## Blocks — `@/design-system/blocks`

All take plain data. Server components, except where noted.

| Block | Use for | Props |
|---|---|---|
| `Section` | Wrapper for any custom section | `tone?: "base" \| "raised"`, `id?` |
| `SiteHeader` | Sticky top nav with theme toggle | `brand`, `links[{label,href}]`, `cta?{label,href}` |
| `Hero` | Page opener | `eyebrow?`, `title`, `lead?`, `actions?[{label,href,variant?}]`, `align?`, `media?` |
| `FeatureGrid` | Benefits, principles, steps | `eyebrow?`, `title`, `lead?`, `items[{title,text,icon?}]`, `columns?: 2\|3\|4`, `tone?` |
| `FilterTabs` | Category pills above a grid | `items[{label,href}]`, `activeHref?` |
| `ResourceGrid` | Portfolio, catalogue, directory cards (image + title + line) | `eyebrow?`, `title?`, `lead?`, `items[{title,description,href,image?,tag?}]`, `columns?`, children = slot above grid |
| `CallToAction` | Closing prompt | `title`, `lead?`, `actions[]` |
| `SiteFooter` | Footer | `brand`, `columns?[{title,links[]}]`, `note?` |
| `Shell` | Layout A frame (sidebar + main column) | `sidebar?`, `sidebarWidth?` (px, default 220; 336 for a settings and filters panel), children |
| `SidebarNav` | Content of the Shell sidebar | `brand`, `groups[{title?,links[{label,href,active?}]}]` |
| `Panel` | Rounded surface in Shell; drives grid columns | children |
| `CardGrid` | 1/2/3/4-column card grid (container query) | `items[{title,description,href,image?,tag?}]` |
| `RailShell` (`./rail`, client) | Layout C frame: brand + vertical nav rail, content in columns 3-10, theme switch, footer | `brand`, `brandHref?`, `nav[{label,href,match?}]`, `footer?`, children |
| `ButtonLink` (`./button-link`, client) | A link styled as Button | `href`, `label`, `variant?`, `size?` |
| `ThemeToggle` (`./theme-toggle`, client) | Light/dark switch: Tabler moon + "tün" / sun + "kün" button | — |

Reference page: `src/app/ds/page.tsx`.

## Controls — `@/design-system/controls` (client). Behaviour: `CONTROLS.md`

| Control | Use for | Props |
|---|---|---|
| `SegmentedControl` | One of 2–5 options (Day / Week / Month, Grid / List) | `value`, `onValueChange`, `items[{value,label?,icon?,ariaLabel?}]`, `size`, `fullWidth`, `ariaLabel` |
| `FilterList` | Vertical single-choice list with a count per row (category, licence filters in a sidebar) | `items[{value,label,count?}]`, `value`, `onValueChange`, `ariaLabel` |
| `AlignmentControl` | Text align left / center / right (+ justify) | `value`, `onValueChange`, `justify?`, `size` |
| `NumberField` | Line height, letter spacing, size, opacity, rotation | `label?`, `icon?`, `value: number \| null`, `onValueChange`, `unit`, `min`, `max`, `step`, `placeholder` |
| `SearchField` | Search with clear and shortcut hint | `value`, `onValueChange`, `placeholder`, `shortcut?`, `size` |
| `TextField` | Single-line text input with a label above (headline / body overrides) | `label`, `value`, `onValueChange`, `placeholder` |
| `IconButton` | Square icon-only button (Button variants and press effect) | `icon` (slot name) or `glyph` (Tabler glyph name, e.g. `code`, `check`), `label` (required), `variant`, `size`, `disabled`, `loading`, `onClick` |
| `DsIcon` (`@/design-system/icon`) | Tabler icon, filled or outline, currentColor (glyphs in `tabler.ts`) | `name` (glyph name), `size`, `strokeWidth` |

Text-tool pieces — `@/design-system/panes` (client).

| Control | Use for | Props |
|---|---|---|
| `TextPane` | Big text surface with a header: input pane (label + `n / max`) or output pane (label + copy) | `label`, `value`, `onValueChange?`, `placeholder`, `readOnly`, `maxLength`, `copyable`, `copyLabel`, `copiedLabel`, `minHeight` |
| `TextareaSelect` | Compact textarea where the user types text or picks a ready value from a chevron dropdown (sample text in a sidebar) | `value`, `onValueChange`, `options: string[]`, `placeholder`, `ariaLabel`, `rows` |
| `PresetSelect` | Pick one long text sample from a list (multi-line options, chevron in the corner) | `value`, `onValueChange`, `options[string \| {value,label}]`, `placeholder`, `ariaLabel` |

Presets: Line height = `NumberField icon="format_line_spacing" unit="%"`; Letter spacing =
`icon="format_letter_spacing" unit="px" step={0.1}`. Demo: `src/app/ds/controls-demo.tsx`.

## Components — `@/components/ui/*`

Interactive primitives from Fluid Functionalism on Base UI. Each follows the size
(default 36px / compact 28px) and shape contexts automatically.

- **Actions:** `button`, `gradient-button`, `input-copy`
- **Forms:** `field`, `input`, `input-group`, `input-message`, `textarea`, `checkbox`,
  `checkbox-group`, `radio-group`, `switch`, `slider`, `select`, `select-menu`, `combobox`,
  `color-picker`, `date-picker`, `calendar`, `typing-field`
- **Navigation:** `tabs`, `breadcrumb`, `sidebar`, `sidebar-menu`, `command-menu`, `menu-item`
- **Overlays:** `dialog`, `dropdown`, `dropdown-sub`, `dropdown-search`, `context-menu`,
  `tooltip`, `mobile-drawer`
- **Content:** `card`, `badge`, `banner`, `accordion`, `table`, `data-table`, `code-block`,
  `carousel-dots`, `file-thumbnail`, `skeleton`, `scroll-area`
- **AI / chat:** `chat-message`, `thinking-indicator`, `thinking-steps`, `ask-user-questions`,
  `confirmation`, `message-scroller`

Rules: use the component's own variants and props; do not override its colours or radius with
classes. If a variant is missing, add it to the component, not at the call site.

## Not in the system yet (ask before inventing)

Pricing table, testimonial/quote, logo cloud, stats row, image gallery/lightbox, blog post
layout, contact form block, mega menu. When one is needed, build it as a new block in
`blocks.tsx` from components + tokens, add it to this table, and add a recipe.
