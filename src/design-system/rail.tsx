"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export type RailLink = { label: string; href: string; match?: string };

/**
 * Layout C — editorial rail (reference: rachelchen.tech, measured at 1440).
 * 12 columns, page margin 24, gap 16. Cols 1-2: brand at the top and a vertical nav that starts where the
 * content starts (240px). Cols 3-10: content. Cols 11-12: theme switch top right. Below 1024px: one column with
 * a horizontal nav and a hairline. A footer row closes the page.
 */
export function RailShell({ brand, brandHref = "/", nav, footer, children }: { brand: string; brandHref?: string; nav: RailLink[]; footer?: ReactNode; children: ReactNode }) {
  const raw = usePathname() || "/";
  const path = raw.length > 1 ? raw.replace(/\/$/, "") : raw;
  const isActive = (l: RailLink) => path === (l.match ?? l.href) || (l.match ? path.startsWith(l.match) : false);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 md:px-6">
      {/* Below 1024px */}
      <header className="flex items-center justify-between gap-4 border-b border-border py-4 lg:hidden">
        <nav aria-label="Main" className="flex gap-5 overflow-x-auto [scrollbar-width:none]">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l) ? "page" : undefined} className={cn("text-[length:var(--fs-title)] transition-colors duration-[var(--dur-fast)]", isActive(l) ? "text-foreground" : "text-faint-foreground hover:text-foreground")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <div className="grid flex-1 grid-cols-1 gap-x-4 lg:grid-cols-12">
        <aside className="relative hidden lg:col-span-2 lg:block">
          <div className="sticky top-0 h-screen pt-7">
            <Link href={brandHref} className="text-[length:var(--fs-body)] text-faint-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground">
              {brand}
            </Link>
            <nav aria-label="Main" className="absolute left-0 top-[240px] flex flex-col gap-3">
              {nav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l) ? "page" : undefined}
                  className={cn("flex items-center gap-2 text-[length:var(--fs-title)] leading-[15px] transition-colors duration-[var(--dur-fast)]", isActive(l) ? "text-foreground" : "text-faint-foreground hover:text-foreground")}
                >
                  <span aria-hidden className={cn("size-1 rounded-full bg-foreground transition-opacity duration-[var(--dur-fast)]", isActive(l) ? "opacity-100" : "opacity-0")} />
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <main className="pt-14 pb-16 lg:col-span-8 lg:pt-[240px]">{children}</main>

        <div className="relative hidden lg:col-span-2 lg:block">
          <div className="sticky top-0 flex justify-end pt-5">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {footer && <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-6 text-[length:var(--fs-body)] text-muted-foreground">{footer}</footer>}
    </div>
  );
}
