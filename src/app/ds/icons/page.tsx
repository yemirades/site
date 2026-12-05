"use client";

/*
 * Catalogue of icon slots. Components ask the icon context for a slot by role
 * (`useIcon("chevron-down")`); FluidRoot fills every slot with Tabler icons
 * (filled where available) from lib/icons-tabler.tsx.
 */
import { useIcons } from "@/lib/icon-context";

export default function IconSlotsPage() {
  const icons = useIcons();
  const names = Object.keys(icons).sort() as (keyof typeof icons)[];
  return (
    <main className="ds-container py-12">
      <p className="ds-eyebrow mb-3">Icons</p>
      <h1 className="ds-h2 mb-2">Icon slots ({names.length})</h1>
      <p className="ds-small mb-8">Tabler Icons, 24px grid: filled where Tabler draws one, outline (stroke 2) where it does not. Use a slot name, not a glyph name.</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {names.map((n) => {
          const Icon = icons[n];
          return (
            <li key={n} className="flex flex-col items-center gap-2 rounded-[var(--radius-xl)] bg-card px-2 py-4 text-foreground">
              <Icon size={24} />
              <span className="text-[length:var(--fs-micro)] leading-[var(--lh-micro)] text-muted-foreground">{n}</span>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
