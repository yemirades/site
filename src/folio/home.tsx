"use client";

import Image from "next/image";
import { ButtonLink } from "@/design-system/button-link";
import { FolioShell, Headline } from "./shell";
import { projects } from "@/data/content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const visuals: Record<string, { image?: string; video?: string; poster?: string; text: string }> = {
  "Mycar Autoservice": {
    video: "case-mycar-autoservice.mp4",
    poster: "case-mycar-autoservice.png",
    text: "A mobile service experience designed around fast booking, clear status updates and confident everyday car care.",
  },
  "BBS Visual Identity": { video: "case-bbs.mp4", poster: "case-bbs.png", text: "A visual identity built as a precise modular system for a contemporary business platform." },
  "Kartell E-commerce": { image: "case-kartell.png", text: "An e-commerce redesign focused on product clarity, editorial rhythm and effortless discovery." },
  "Collection of logos": { image: "case-logo-collection.png", text: "A curated collection of selected logotypes and marks created for brands across different industries." },
};

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-[16rem] flex-col gap-1">
      <p className="text-[length:var(--fs-caption)] text-faint-foreground">{label}</p>
      <p className="text-[length:var(--fs-body)] leading-[var(--lh-body)] text-foreground">{children}</p>
    </div>
  );
}

function Case({ title, year, href }: { title: string; year: string; href?: string }) {
  const v = visuals[title];
  const media = (
    <div className="relative aspect-[16/9] overflow-hidden bg-[var(--surface-2)]">
      {v?.video ? (
        <video autoPlay muted loop playsInline preload="metadata" poster={`${basePath}/${v.poster}`} className="size-full object-cover">
          <source src={`${basePath}/${v.video}`} type="video/mp4" />
        </video>
      ) : (
        <Image src={`${basePath}/${v?.image ?? "case-bbs.png"}`} alt={`${title} project image`} fill sizes="(max-width: 1024px) 100vw, 460px" className="object-cover" />
      )}
    </div>
  );
  return (
    <article className="flex flex-col gap-3">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block">
          {media}
        </a>
      ) : (
        media
      )}
      <div className="flex flex-col gap-1">
        <p className="text-[length:var(--fs-body)] leading-[var(--lh-body)]">
          <span className="font-medium text-foreground">{title}</span>
          <span className="mx-2 text-faint-foreground">/</span>
          <span className="text-faint-foreground">{href ? `Full case ${year}` : `Case soon ${year}`}</span>
        </p>
        <p className="ds-small max-w-[34ch]">{v?.text}</p>
      </div>
    </article>
  );
}

export function FolioHome() {
  return (
    <FolioShell>
      <Headline>
        Sälem! I’m a product designer with a background in graphic design.
      </Headline>

      <div className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
        <Meta label="Currently">Product designer at Mycar Group</Meta>
        <Meta label="Based in">Almaty, Qazaqstan</Meta>
      </div>

      <section id="cases" aria-label="Cases" className="mt-16 grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-2">
        {projects.map((p) => (
          <Case key={p.title} title={p.title} year={p.year} href={p.href} />
        ))}
      </section>

      <section id="contacts" className="mt-24 flex flex-col gap-6 border-t border-border pt-10">
        <p className="max-w-[40ch] text-[length:var(--ds-fs-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
          I believe great design balances clear logic with strong visual expression, creating experiences that are intuitive, purposeful, and visually engaging.
        </p>
        <p className="ds-lead max-w-[36ch]">Want to discuss your project or have a coffee? Let’s gooo!</p>
        <div>
          <ButtonLink href="https://t.me/yemirades" label="Get in touch" variant="primary" />
        </div>
      </section>
    </FolioShell>
  );
}
