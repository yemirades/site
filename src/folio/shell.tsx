"use client";

import type { ReactNode } from "react";
import { RailShell, type RailLink } from "@/design-system/rail";
import { LiveClock } from "@/components/LiveClock";
import { socials } from "@/data/content";

const nav: RailLink[] = [
  { label: "Cases", href: "/folio" },
  { label: "Gallery", href: "/folio/gallery" },
  { label: "About me", href: "/folio/about" },
];

/** Frame shared by every /folio page: the editorial rail (Layout C) with the site nav and footer. */
export function FolioShell({ children }: { children: ReactNode }) {
  return (
    <RailShell
      brand="Mirat Yerbolatov"
      brandHref="/folio"
      nav={nav}
      footer={
        <>
          <p className="flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-[var(--positive)]" />
            Almaty, Qazaqstan · <LiveClock />
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-[var(--dur-fast)] hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="https://drive.google.com/file/d/1l_eRFFkcoUDwDZu8Ee2tsMENqswY1ls1/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="transition-colors duration-[var(--dur-fast)] hover:text-foreground">
                CV
              </a>
            </li>
          </ul>
        </>
      }
    >
      {children}
    </RailShell>
  );
}

/** Page headline, same on every page. */
export function Headline({ children }: { children: ReactNode }) {
  return <h1 className="text-[length:clamp(36px,4.6vw,64px)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground">{children}</h1>;
}
