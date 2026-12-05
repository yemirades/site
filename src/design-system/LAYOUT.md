# LAYOUT.md — desktop layout rules

Three layouts. Pick one per page; do not mix them.

## Layout A — app shell (directories, catalogues, dashboards)

Measured on designbookmark.com/design/inspiration at 1920, 1440, 1280, 1024, 768 and 375px wide.

```
Shell      max-width 1440, centred, padding 16, gap 8
├─ Sidebar width 220, sticky top 16, height 100vh-32, radius 20, bg card. Hidden below 1024px.
└─ Main    flex 1, column, gap 8
   └─ Panel  radius 20, bg card, padding 20. Its width drives the columns.
      └─ CardGrid  column gap 12, row gap 24
```

| Panel content width | Columns | Card width at 1440 shell |
|---|---|---|
| < 672 | 1 | — (303 at 375px) |
| ≥ 672 | 2 | 342 at 768px, 356 at 1024px |
| ≥ 896 | 3 | 319 at 1280px |
| ≥ 1024 | 4 | **276** at 1440px and wider |

- Columns follow the **panel**, not the window (container query), so a panel stays right when the sidebar
  appears or when it is placed in another layout.
- Beyond 1440px the shell stays 1440 wide and centred; the grid does not grow past 4 columns.
- Page padding below 1024px: shell 16 + panel 20 = 36px from the screen edge. No sidebar; put navigation in the header or a menu.
- Card: media 16:10 (radius 12, `shadow-surface-1`), then title (12px) and one muted line, gap 10 / 2.
  Never put a border or background on the card itself.
- Vertical rhythm: 8 between panels, 20 inside a panel, 24 between card rows, 12 between card columns.

The sidebar is a scroll container. The app scrolls the page with Lenis, which swallows the wheel over nested scrollers: `Shell` marks the sidebar `data-lenis-prevent`, and any other scrollable element inside the page (menus, lists) needs the same attribute.

Sidebar width: 220 by default; pass `sidebarWidth={336}` to `Shell` (sets `--ds-sidebar-w`) when the sidebar carries settings and filters instead of navigation.
A global header may be the first panel of the main column; below 1024px the sidebar is hidden, so give its content a collapsible panel in the page flow.

Code: `Shell`, `SidebarNav`, `Panel`, `CardGrid` in `blocks.tsx`; tokens `--ds-shell-*`, `--ds-sidebar-w`,
`--ds-panel-pad`, `--ds-grid-gap-x/y`; classes `.ds-shell .ds-sidebar .ds-main .ds-panel .ds-cards .ds-media`.
Reference page: `src/app/ds/directory/page.tsx`.

## Layout C — editorial rail (portfolio, notes, case index)

Measured on rachelchen.tech at 1440. Block: `RailShell` in `rail.tsx` (client).

```
Page      max-width 1600, side margin 24 (16 below 768)
Grid      12 columns, gap 16
├─ cols 1-2   Rail: brand top-left (28px from top), vertical nav starting at y=240, sticky. Active item: ink + 4px dot.
├─ cols 3-10  Content, top padding 240 (aligns with the nav). Headline, a row of Meta, then a 2-column card grid.
└─ cols 11-12 Theme switch, top right, sticky
Footer    hairline, one row: status left, links right
```

- Below 1024px: no rail; a horizontal nav and the theme switch sit in a header with a hairline; content is one column.
- Headline: clamp(36px, 4.6vw, 64px), weight 500, line-height 1.08, tracking -3%. Meta: caption label above a body line, gap 4.
- Cards: media 16:9 with no radius, then one caption line `Title / year`, then one muted line. Grid 2 columns, gap 16 x 40.
- Reference page: `src/app/folio/page.tsx` (`src/folio/home.tsx`).

## Layout B — marketing page (landing, about, case study)

```
Section  vertical padding clamp(64px, 10vw, 120px), alternates base / raised
└─ ds-container  max-width 72rem (1152px), horizontal padding clamp(16px, 4vw, 32px)
```

- Text blocks max 3xl (48rem); Hero copy max 3xl; lead max-w-xl.
- Card grids: 1 / 2 / 3 columns at the standard breakpoints (640 / 1024), gap 16 (cards) or 20 / 32 (media).
- Header is sticky, 56px high, hairline bottom border; nav hides below 768px.

Code: `Section`, `Hero`, `FeatureGrid`, `ResourceGrid`, … Reference page: `src/app/ds/page.tsx`.

## Breakpoints

| Name | Width | What changes |
|---|---|---|
| Mobile | < 768 | one column, no sidebar, nav in a menu |
| Tablet | 768–1023 | two columns, no sidebar |
| Laptop | 1024–1279 | sidebar 220, 2 columns in the panel |
| Desktop | 1280–1439 | sidebar 220, 3 columns |
| Wide | ≥ 1440 | shell fixed at 1440, 4 columns, extra space becomes margin |

Test every layout at 375, 768, 1024, 1280 and 1440.

## Figma

Layout grid styles (columns, gutter 12) for the panel content frame: `Grid/Wide 1140 · 4 col`,
`Grid/Desktop 980 · 3 col`, `Grid/Laptop 724 · 2 col`, `Grid/Tablet 696 · 2 col`, `Grid/Mobile 303 · 1 col`.
Example frames in the `Layout` section: `Layout / 1440`, `/ 1280`, `/ 1024`, `/ 768`, `/ 375`, built from the same
components (SidebarItem, SearchField, SegmentedControl, FilterTab, ResourceCard) with the style applied to `Cards`.
