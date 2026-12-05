# RECIPES.md — page templates as block orders

Each recipe is the order of blocks for a page type. Fill props from the user's brief.
Keep to one `ds-hero` per page and one primary action per section.

## Landing (product / service)

1. `SiteHeader` — brand, 3–4 links, one CTA
2. `Hero` — outcome-led title, one-sentence lead, primary + secondary action
3. `FeatureGrid` (3 columns, `tone="raised"`) — what you get
4. `ResourceGrid` (3 columns) — examples, cases or screenshots
5. `FeatureGrid` (2 columns) — how it works / FAQ-style points
6. `CallToAction` — repeat the primary action
7. `SiteFooter`

## Directory / catalogue (Layout A, like DesignBookmark)

1. `Shell` with `SidebarNav` (brand, Browse, Categories)
2. One `Panel`: heading + one line, toolbar row (`SearchField` + `SegmentedControl`), `FilterTabs`, `CardGrid`
3. More panels below for other sections (8px apart). No marketing blocks inside.

Reference: `src/app/ds/directory/page.tsx`. Numbers: `LAYOUT.md`.

## Portfolio (Layout B)

1. `SiteHeader`
2. `Hero` (`align="left"`, no actions or a single one)
3. `ResourceGrid` with `FilterTabs` as children — the main content, 3 columns, real images
4. `CallToAction` — "work with me"
5. `SiteFooter`

## Docs / content hub

1. `SiteHeader`
2. `Hero` (compact copy)
3. `ResourceGrid` (2 columns) — guides, with `tag` as the topic
4. `SiteFooter`

## About / studio

1. `SiteHeader`
2. `Hero` with `media` (team photo)
3. `FeatureGrid` (4 columns) — values or numbers
4. `CallToAction`
5. `SiteFooter`

## Catalogue with live settings (Qarıp)

1. Layout A: `Shell` with `sidebarWidth={336}`. Global header = first panel of the main column (brand, sections, theme).
2. Sidebar = settings and filters: `SearchField`, sample input, `SegmentedControl` (script), `NumberField` (size, spacing), `AlignmentControl`,
   `FilterList` with counts (category, licence), sort. Below 1024px the same controls sit in a collapsible panel above the results.
3. Main = results panel: count + view toggle (list is the default). List row = one card in page colour with a hairline ring, no divider inside: specimen (link, hover wash) and below it one footer line with name, NEW tag (Figma `dBubble`, brand orange `#FF6200`, top-right corner of the row), maker · count · licence, and one outlined button on the right. No page-level breadcrumbs or eyebrow paths; a hero is added only when asked. Grid card = specimen as the media, name + meta + one action under it.

## Text tool (converter, formatter, translator)

1. `PresetSelect` (samples) on top, then a 2-column grid of `TextPane`: input (`maxLength`) and output (`readOnly`, `copyable`).
2. Max width 1440, padding 16, gap 12.

## Product app shell (not marketing)

Use `Sidebar` + `Tabs` + `DataTable` from `@/components/ui`, size `compact` on `FluidProvider`.
No marketing blocks inside the app.

## Process an agent should follow

1. Read `DESIGN.md`, `COMPONENTS.md` and this file.
2. Pick the recipe closest to the brief. State the block order and the copy in one message.
3. Create the route: layout with `className="ds"` + tokens import; page composed of blocks.
4. Open it in the browser: light and dark, 375px and 1280px. Fix anything that breaks a hard rule.
5. If a needed block does not exist, add it to `blocks.tsx` and update `COMPONENTS.md`.
