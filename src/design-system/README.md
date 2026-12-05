# Mirat DS

Tokens, page blocks and agent instructions. Look inspired by designbookmark.com and
fluidfunctionalism.com.

```
tokens.css        CSS variables under .ds (light + dark), type classes
theme.css         Tailwind v4 mapping for fresh projects (this repo already has it)
blocks.tsx        SiteHeader, Hero, FeatureGrid, FilterTabs, ResourceGrid, CallToAction, SiteFooter
button-link.tsx   link styled as Button (client)
theme-toggle.tsx  light/dark switch (client)
DESIGN.md         rules an agent must follow
COMPONENTS.md     catalogue of blocks and ui components
RECIPES.md        block order per page type
```

Preview: `npm run dev`, open `/ds`.

## Using it with an agent

**Claude Code** — the skill is at `.claude/skills/ds/SKILL.md`. Say: "/ds make a landing page for X".
**Codex / others** — add to the project `AGENTS.md`:

```md
## Design system
Before writing UI read src/design-system/DESIGN.md, COMPONENTS.md and RECIPES.md.
Build pages from blocks in src/design-system/blocks.tsx and components in src/components/ui.
Never use raw colours, font sizes, shadows or radii; use tokens from tokens.css.
```

## Using it in a new site

1. `npx create-next-app@latest`, then `npx shadcn@latest init` (Base UI).
2. Copy `src/design-system/`, `src/components/ui/`, and `src/lib/` from this repo
   (or add components with `npx shadcn add @fluid/<name>`; the registry is in `components.json`).
3. In `globals.css`: `@import "tailwindcss"; @import "../design-system/theme.css"; @import "../design-system/tokens.css";`
4. Wrap the app in `FluidRoot` and give the layout `className="ds"`.
5. Copy `.claude/skills/ds/` and the AGENTS.md block above.

Next step to make it a one-command install: publish `src/design-system` as a shadcn registry
(`registry.json`) so `npx shadcn add https://your-domain/r/ds.json` pulls everything.
