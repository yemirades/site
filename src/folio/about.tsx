"use client";

import Image from "next/image";
import { FolioShell, Headline } from "./shell";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const media = [
  { kind: "video", src: "about-run-video.mp4", poster: "about-run-video-poster.jpg", alt: "Mirat at the Istanbul Half Marathon", w: 1200, h: 956 },
  { kind: "image", src: "about-istanbul.jpg", alt: "Mirat in Istanbul", w: 1280, h: 960 },
  { kind: "image", src: "about-marathon.jpg", alt: "Mirat running the Almaty Half Marathon", w: 1278, h: 1600 },
  { kind: "image", src: "about-inter.jpg", alt: "FC Internazionale Milano at Mirat’s workspace", w: 1200, h: 1600 },
  { kind: "image", src: "about-coffee.jpg", alt: "Turkish coffee and water", w: 960, h: 1280 },
  { kind: "image", src: "about-bread.jpg", alt: "Fresh bread in Almaty", w: 960, h: 1280 },
  { kind: "image", src: "about-pixel-portrait.png", alt: "Pixel portrait of Mirat", w: 1600, h: 1600 },
] as const;

export function FolioAbout() {
  return (
    <FolioShell>
      <Headline>Hi, I’m Mirat, a designer based in Almaty.</Headline>
      <p className="ds-lead mt-8 max-w-[52ch]">
        Outside of work, I’m passionate about running and have completed two full marathons. I’m also a devoted fan of FC Internazionale Milano (Forza Inter!). My favorite city is Istanbul (not Constantinople) — the only place I’ve visited outside Kazakhstan so far, but one that left a lasting impression on me.
      </p>
      <ul className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid">
        {media.map((m) => (
          <li key={m.src}>
            <div className="relative w-full overflow-hidden bg-[var(--surface-2)]" style={{ aspectRatio: `${m.w} / ${m.h}` }}>
              {m.kind === "video" ? (
                <video autoPlay muted loop playsInline preload="metadata" poster={`${basePath}/${m.poster}`} aria-label={m.alt} className="size-full object-cover">
                  <source src={`${basePath}/${m.src}`} type="video/mp4" />
                </video>
              ) : (
                <Image src={`${basePath}/${m.src}`} alt={m.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px" className="object-cover" />
              )}
            </div>
          </li>
        ))}
      </ul>
    </FolioShell>
  );
}
