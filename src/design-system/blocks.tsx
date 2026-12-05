/*
 * Mirat DS — page blocks.
 *
 * Every block takes plain data (strings, arrays, hrefs) and nothing else, so an
 * agent can build a page by filling props, never by inventing markup:
 *
 *   <SiteHeader brand="Studio" links={[...]} cta={{ label: "Contact", href: "#" }} />
 *   <Hero title="..." lead="..." actions={[...]} />
 *   <FeatureGrid items={[...]} />
 *   <ResourceGrid items={[...]} />
 *   <CallToAction ... />
 *   <SiteFooter ... />
 *
 * Blocks are server components (no state) and render only inside `.ds`.
 * Styling comes from tokens.css; do not add colours, radii or font sizes here
 * that are not tokens.
 */

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./button-link";
import { ThemeToggle } from "./theme-toggle";

export type Action = { label: string; href: string; variant?: "primary" | "secondary" | "tertiary" };
export type NavLink = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Section: the only vertical-rhythm wrapper. Every block uses it.      */
/* ------------------------------------------------------------------ */
export function Section({
  id,
  tone = "base",
  children,
  className,
}: {
  id?: string;
  /** base = page background, raised = card-coloured band */
  tone?: "base" | "raised";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("ds-section", tone === "raised" && "bg-card", className)}
    >
      <div className="ds-container">{children}</div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 flex max-w-2xl flex-col gap-3", align === "center" && "mx-auto items-center text-center")}>
      {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
      <h2 className="ds-h2">{title}</h2>
      {lead && <p className="ds-lead">{lead}</p>}
    </div>
  );
}

function Actions({ actions }: { actions?: Action[] }) {
  if (!actions?.length) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((a, i) => (
        <ButtonLink key={a.href + a.label} href={a.href} label={a.label} variant={a.variant ?? (i === 0 ? "primary" : "tertiary")} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SiteHeader                                                           */
/* ------------------------------------------------------------------ */
export function SiteHeader({
  brand,
  brandHref = "/",
  links = [],
  cta,
  embedded = false,
}: {
  brand: string;
  brandHref?: string;
  links?: NavLink[];
  cta?: Action;
  embedded?: boolean;
}) {
  return (
    <header
      className={cn(
        "border-b border-border bg-background/80 backdrop-blur-md",
        !embedded && "sticky top-0",
      )}
      style={{ zIndex: "var(--z-sticky)" }}
    >
      <div className={cn("flex h-14 items-center gap-6", embedded ? "px-[var(--ds-panel-pad)]" : "ds-container")}>
        <a href={brandHref} className="text-[length:var(--fs-title)] font-semibold tracking-tight text-foreground">
          {brand}
        </a>
        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              className="rounded-lg px-3 py-1.5 text-[length:var(--fs-body)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:bg-hover hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        {links.length > 0 && (
          <details className="relative ml-auto md:hidden">
            <summary className="flex h-8 cursor-pointer list-none items-center rounded-lg px-3 text-[length:var(--fs-body)] text-foreground hover:bg-hover [&::-webkit-details-marker]:hidden">
              Мәзір
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-10 z-10 flex min-w-40 flex-col rounded-xl border border-border bg-background p-1 shadow-lg">
              {links.map((l) => (
                <a key={l.href + l.label} href={l.href} className="rounded-lg px-3 py-2 text-[length:var(--fs-body)] text-foreground hover:bg-hover">
                  {l.label}
                </a>
              ))}
            </nav>
          </details>
        )}
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {cta && <ButtonLink size="compact" href={cta.href} label={cta.label} variant={cta.variant ?? "primary"} />}
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
export function Hero({
  eyebrow,
  title,
  lead,
  actions,
  align = "left",
  media,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: Action[];
  align?: "left" | "center";
  /** Optional visual under the text: an <img>, a demo, a video. */
  media?: ReactNode;
}) {
  return (
    <Section>
      <div className={cn("flex max-w-3xl flex-col gap-6", align === "center" && "mx-auto items-center text-center")}>
        {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
        <h1 className="ds-hero">{title}</h1>
        {lead && <p className="ds-lead max-w-xl">{lead}</p>}
        <Actions actions={actions} />
      </div>
      {media && (
        <div className="mt-14 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card">{media}</div>
      )}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FeatureGrid: 2-4 columns of title + text, optional icon              */
/* ------------------------------------------------------------------ */
export type Feature = { title: string; text: string; icon?: ReactNode };

export function FeatureGrid({
  eyebrow,
  title,
  lead,
  items,
  columns = 3,
  tone = "base",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  items: Feature[];
  columns?: 2 | 3 | 4;
  tone?: "base" | "raised";
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Section tone={tone}>
      <SectionHead eyebrow={eyebrow} title={title} lead={lead} />
      <div className={cn("grid gap-4", cols)}>
        {items.map((f) => (
          <article
            key={f.title}
            className={cn(
              "flex flex-col gap-3 rounded-[var(--radius-panel)] p-6 shadow-surface-2",
              tone === "raised" ? "bg-surface-3" : "bg-card",
            )}
          >
            {f.icon && <div className="text-foreground [&_svg]:size-5">{f.icon}</div>}
            <h3 className="text-[length:var(--fs-title)] font-semibold leading-snug text-foreground">{f.title}</h3>
            <p className="ds-small">{f.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FilterTabs: the DesignBookmark sub-category row                      */
/* ------------------------------------------------------------------ */
export function FilterTabs({ items, activeHref }: { items: NavLink[]; activeHref?: string }) {
  return (
    <nav aria-label="Filter" className="-mx-1 mb-8 flex flex-wrap gap-1.5">
      {items.map((t) => {
        const active = t.href === activeHref;
        return (
          <a
            key={t.href + t.label}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[length:var(--fs-body)] font-medium transition-colors duration-[var(--dur-fast)]",
              active ? "bg-foreground text-background" : "bg-secondary text-muted-foreground hover:bg-hover hover:text-foreground",
            )}
          >
            {t.label}
          </a>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* ResourceGrid: preview + title + one line + link (DesignBookmark card) */
/* ------------------------------------------------------------------ */
export type Resource = { title: string; description: string; href: string; image?: string; tag?: string };

export function ResourceGrid({
  eyebrow,
  title,
  lead,
  items,
  columns = 3,
  children,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  items: Resource[];
  columns?: 2 | 3 | 4;
  /** Slot above the grid, usually <FilterTabs/>. */
  children?: ReactNode;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Section>
      {title && <SectionHead eyebrow={eyebrow} title={title} lead={lead} />}
      {children}
      <ul className={cn("grid gap-x-5 gap-y-8", cols)}>
        {items.map((r) => (
          <li key={r.href + r.title}>
            <a href={r.href} className="group flex flex-col gap-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] bg-secondary shadow-surface-1">
                {r.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={r.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
                  />
                )}
                {r.tag && (
                  <span className="absolute left-2.5 top-2.5 rounded-[var(--radius-pill)] bg-background/85 px-2 py-0.5 text-[length:var(--fs-micro)] font-medium text-foreground backdrop-blur">
                    {r.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[length:var(--fs-title)] font-semibold leading-snug text-foreground">{r.title}</h3>
                <p className="ds-small line-clamp-2">{r.description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* CallToAction                                                         */
/* ------------------------------------------------------------------ */
export function CallToAction({ title, lead, actions }: { title: string; lead?: string; actions: Action[] }) {
  return (
    <Section>
      <div className="flex flex-col items-center gap-6 rounded-[var(--radius-panel)] bg-card px-6 py-16 text-center shadow-surface-2">
        <h2 className="ds-h2 max-w-xl">{title}</h2>
        {lead && <p className="ds-lead max-w-lg">{lead}</p>}
        <Actions actions={actions} />
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* SiteFooter                                                           */
/* ------------------------------------------------------------------ */
export function SiteFooter({
  brand,
  columns = [],
  note,
}: {
  brand: string;
  columns?: { title: string; links: NavLink[] }[];
  note?: string;
}) {
  return (
    <footer className="border-t border-border py-12">
      <div className="ds-container flex flex-col gap-10 md:flex-row md:justify-between">
        <div className="flex max-w-xs flex-col gap-2">
          <span className="text-[length:var(--fs-title)] font-semibold text-foreground">{brand}</span>
          {note && <p className="ds-small">{note}</p>}
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title} className="flex flex-col gap-2">
              <span className="ds-eyebrow">{c.title}</span>
              {c.links.map((l) => (
                <a
                  key={l.href + l.label}
                  href={l.href}
                  className="ds-small transition-colors duration-[var(--dur-fast)] hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ================================================================== */
/* Layout A: app shell (directory, catalogue, dashboard)               */
/*   Measured on designbookmark.com: 1440 max, 16 pad, 8 gap, 220      */
/*   sidebar from 1024px, r20 panels with 20 pad, container-query grid  */
/* ================================================================== */

/** Page frame: optional sticky sidebar plus a main column of panels. */
export function Shell({ sidebar, sidebarWidth, children }: { sidebar?: ReactNode; /** px, default 220 (token --ds-sidebar-w). 336 fits a settings and filters panel. */ sidebarWidth?: number; children: ReactNode }) {
  return (
    <div className="ds-shell" style={sidebarWidth ? ({ "--ds-sidebar-w": `${sidebarWidth}px` } as CSSProperties) : undefined}>
      {sidebar && (
        // data-lenis-prevent: the app scrolls the page with Lenis, which would swallow the wheel over this scrollable column.
        <aside className="ds-sidebar" aria-label="Sidebar" data-lenis-prevent>
          {sidebar}
        </aside>
      )}
      <div className="ds-main">{children}</div>
    </div>
  );
}

/** Rounded surface inside Shell. Its width drives the CardGrid columns. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("ds-panel", className)}>{children}</section>;
}

export type SidebarGroup = { title?: string; links: (NavLink & { active?: boolean })[] };

/** Content for Shell's sidebar: brand, then groups of links. */
export function SidebarNav({ brand, brandHref = "/", groups }: { brand: string; brandHref?: string; groups: SidebarGroup[] }) {
  return (
    <nav aria-label="Sections" className="flex h-full flex-col gap-5 overflow-y-auto p-3">
      <a href={brandHref} className="px-2 py-1 text-[length:var(--fs-title)] font-semibold tracking-tight text-foreground">
        {brand}
      </a>
      {groups.map((g, gi) => (
        <div key={g.title ?? gi} className="flex flex-col gap-0.5">
          {g.title && <span className="ds-eyebrow px-2 pb-1">{g.title}</span>}
          {g.links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              aria-current={l.active ? "page" : undefined}
              className={cn(
                "rounded-[var(--radius-lg)] px-2.5 py-1.5 text-[length:var(--fs-body)] font-medium transition-colors duration-[var(--dur-fast)]",
                l.active ? "bg-[var(--active)] text-foreground" : "text-muted-foreground hover:bg-[var(--hover)] hover:text-foreground",
              )}
            >
              {l.label}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

/**
 * Cards in the shell grid: 1 col, 2 from 672px, 3 from 896px, 4 from 1024px
 * of PANEL width (container query), gap 12 / 24, media 16:10.
 */
export function CardGrid({ items }: { items: Resource[] }) {
  return (
    <ul className="ds-cards">
      {items.map((r) => (
        <li key={r.href + r.title}>
          <a href={r.href} className="group flex flex-col gap-2.5">
            <div className="ds-media relative rounded-[var(--radius-xl)] shadow-surface-1">
              {r.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={r.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
                />
              )}
              {r.tag && (
                <span className="absolute left-2 top-2 rounded-[var(--radius-pill)] bg-background/85 px-2 py-0.5 text-[length:var(--fs-micro)] font-medium text-foreground backdrop-blur">
                  {r.tag}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <h3 className="text-[length:var(--fs-caption)] leading-[var(--lh-caption)] font-medium text-foreground">{r.title}</h3>
              <p className="line-clamp-2 text-[length:var(--fs-caption)] leading-[var(--lh-caption)]">{r.description}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
