# CONTROLS.md — how controls behave (Figma-style inspector)

Rules for any panel of settings, toolbar or filter bar. Source of truth for behaviour;
components are in `controls.tsx`. If a control you need is not here, copy the closest
one and keep these rules.

## Panel anatomy

- A panel is a `bg-card` surface (radius 20 as `Panel`, or 12 inside a sidebar), padding 12–20.
- **Section header:** `ds-eyebrow` (12px, 500, `faint-foreground`), sentence case, optional collapse chevron on the right.
- **Field = label + control.** Label above the control, 12px `muted-foreground`, gap 6.
  Fields sit in a 2-column grid with gap 8; a lone control spans both columns.
- **Heights:** inspector controls are **28px** (`size="compact"`, the default for panels);
  forms and toolbars on marketing pages are **36px** (`size="default"`). Never mix the two in one row.
- **Radius** 8 (`--radius-lg`) on fields, 6 on items inside them. Fill `secondary`; hover adds a 1px
  `border-strong` ring; focus makes the fill one step darker (no stroke). No drop shadows on fields.
- Icons inside controls: Tabler (filled where it exists), 14px compact / 16–18px default, `muted-foreground`.

## Number field (`NumberField`)

Line height, letter spacing, size, opacity, rotation, spacing.

| Input | Result |
|---|---|
| Focus (click or Tab) | selects all text |
| Type a value, **Enter** | commits and leaves the field |
| **Tab** / click away | commits |
| **Esc** | reverts to the last value and leaves the field |
| **↑ / ↓** | ± 1 step (the field's `step`) |
| **Shift + ↑/↓** | ± 10 steps |
| **Alt/Option + ↑/↓** | ± 0.1 step |
| Drag the **icon** left/right | scrubs the value, 1px = 1 step; Shift ×10, Alt ×0.1; cursor `ew-resize` |
| Expression `100+20`, `12*1.5`, `(8+4)/2` | evaluated on commit (digits and `+ - * / ( )` only) |
| Unit typed or not (`-0.5`, `-0.5px`) | unit is added back automatically (`px`, `%`, `°`) |
| Empty | means **Auto**: `null`, shows the placeholder |
| Out of range | clamped to `min` / `max` on commit |

Defaults: **Line height** `%`, step 1, min 0, placeholder "Auto" · **Letter spacing** `px`, step 0.1 ·
**Font size** `px`, step 1, min 1 · **Opacity** `%`, step 1, 0–100 · **Rotation** `°`, step 1.
Show at most 2 decimals. Never show a spinner or +/- buttons.

## Segmented control (`SegmentedControl`)

Pick exactly one of 2–5 short options that change the view or a setting. Not for navigation
between pages (use Tabs) and not for more than 5 options (use Select).

- One selected item always; the selected item is a raised `background` pill with `shadow-surface-2`
  sliding to the new item in 160ms (spring, no bounce). Track is `tint`.
- Items are equal width, label centred, 13px (12px compact) medium. Selected text `foreground`,
  others `muted-foreground`; hover tints the item with `hover`.
- **Keyboard:** the group is one tab stop (roving tabindex). ← → (and ↑ ↓) move AND select;
  Home / End jump to first / last; disabled items are skipped. Focus ring is 1px `focus-ring`
  around the focused item only, visible for keyboard users.
- Semantics: `role="radiogroup"` with `role="radio"` items. Icon-only items **must** have `ariaLabel`.
- States to design: Rest, Hover (item), Pressed, Focus, Disabled (whole control, 50%).

## Alignment control (`AlignmentControl`)

Segmented control with icons only: left, center, right, optional justify
(`format_align_*`). Compact by default, 3–4 equal items, always labelled for screen readers
("Align left"…). Value is `left | center | right | justify`.

## Search field (`SearchField`)

- Leading search icon, input, trailing slot: **clear button** (x) once there is text, otherwise an optional
  shortcut hint (`⌘K`) hidden while focused. `role="search"`.
- **Esc** clears the text; with empty text it leaves the field. **⌘/Ctrl+K** focuses the field when a
  `shortcut` is set. Filter results as the user types (debounce 150ms for network search).
- Clear returns focus to the input. Placeholder says what is searched: "Search 350 resources".
- States: Rest, Hover (border-strong ring), Focus (background fill + focus ring), Filled, Disabled.

## Icon button (`IconButton`)

Square button with one icon, for toolbars, row actions, close and more-menus. Not for the main action of a section
(use a labelled Button).

- Same variants and states as Button: Primary, Secondary, Tertiary, Ghost, Destructive; Rest, Hover, Pressed, Focus, Disabled.
  Default **36px** (icon 16), Compact **28px** (icon 14), radius 8, icon stroke 1.5 for outline glyphs.
- **`label` is required**: it is the accessible name and the native tooltip (`title`). Icon-only without a name fails review.
- Use the same icon for the same action everywhere (`x` close, `dots` more, `copy` copy, `trash` delete). Toggle actions
  keep the glyph and change the pressed state, they do not swap to another glyph.
- Several icon buttons in a row: 4px gap (compact) or 8px (default); do not mix primary icon buttons in one row.
- Touch screens: keep 36px, or add padding so the hit area is at least 44px.

## Filter list (`FilterList`)

A vertical list for one choice among 3–9 filters, with a count at the right of each row. Lives in a sidebar section under a 12px
caption label. Rows are 32px, radius 8; the chosen row has the `active` wash and medium weight, the others `muted-foreground` with
a `hover` wash. Buttons with `aria-pressed`, in a `role="group"`. Use `SegmentedControl` instead for 2–5 short options in a row.

## Text pane (`TextPane`)

Two panes side by side (12px gap, one column below 768px): input on the left, result on the right.

- Surface `card`, radius 20, padding 24, min height 360. Header row: label 13px `muted-foreground` on the left; on the right
  a counter `n / max` (tabular numbers, thousands grouped with a space) for an input pane, or a **copy** action for an output pane.
- Text is display size `clamp(24px, 2.4vw, 32px)`, line-height 1.2, tracking −0.02em, `foreground`; placeholder `faint-foreground`.
  The text area fills the pane; the pane scrolls its text, the page does not jump.
- Focus: the whole pane fills one step darker (`secondary`), the text area draws nothing.
- Copy: disabled and faint while empty; click copies and shows "Copied" + check for 1.6s. The output pane is read-only
  but selectable and focusable.
- The counter enforces the limit (input is cut at `max`), it does not just warn.

## Preset select (`PresetSelect`)

A select for choosing a long sample or template, not a short value (use `Select` for short values).

- Trigger: `surface-1`, radius 20, padding 24 (64 on the right), min height 120, text 24px, chevron in a 40px square at the top right.
  Hover → `surface-2`. **Open or keyboard focus:** fill `surface-2`, no ring; the chevron square gets the `tint` fill and flips up.
- Menu: opens 8px below the trigger, same width, `popover` surface, radius 20, padding 8, `shadow-surface-5`, max height 320, scrolls.
  Options: padding 16 × 12, radius 16, 16px text, wraps to several lines. Active (hover or arrow key) = `card` fill; the chosen one is medium weight.
- **Keyboard:** ↓ ↑ Enter Space open; ↓ ↑ Home End move the active option; Enter or Space chooses and closes; Esc and Tab close.
  Focus stays on the trigger (`aria-activedescendant`). Click outside closes. `role="combobox"` + `listbox` / `option`.
- Choosing a sample may replace the content of the neighbouring pane; say so in the label ("Text sample").

## Active and focus states

- **Text fields, panes and selects have no stroke when active.** The state is a fill step: Input, Textarea, SearchField and
  NumberField go to `selected`, TextPane to `secondary`, PresetSelect (open or focused) to `surface-2`. The caret and the
  placeholder-to-text change carry the rest. Hover keeps its 1px `border-strong` hairline on fields, but not while focused.
- **Keyboard focus on buttons, segments, links and icon buttons keeps a 1px `focus-ring` (the ink) outline with a 2px offset,
  shown only for `:focus-visible`.** Removing it would leave keyboard users without a position marker; if a project wants it
  gone, replace it with a fill or underline change instead of nothing.
- One indicator per control: the inner input or textarea gets `outline-none` and draws nothing.
- The fill step is subtle (about 1.1:1 on the page colour). It passes "focus is visible" but not the stricter non-text contrast
  of 3:1; for forms where that matters, use a stronger step (`--stroke-secondary` or `--hover-layer` over `selected`).
- Implementation traps: the global outline rule lives in `@layer base` so Tailwind utilities can switch it off (unlayered CSS
  beats every layer); `outline-none` also sets the outline style to none, so a component that draws its own outline must add
  `outline-solid` next to `outline-1`.

## General

- Controls change the value immediately (no Apply button) unless the change is destructive or expensive.
- Disabled = 50% opacity, not focusable, no hover. Errors = `destructive` ring plus message below.
- Every control is operable by keyboard alone and has an accessible name (visible label or `ariaLabel`).
- Do not invent a new control look for a one-off setting; compose these.
