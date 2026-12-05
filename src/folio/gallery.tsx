"use client";

import Image from "next/image";
import { FolioShell, Headline } from "./shell";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

type Item = { title: string; year: string; src: string; media: "image" | "video"; poster?: string; fit?: "cover" | "contain" };

const items: Item[] = [
  { title: "Don’t quit", year: "2026", src: "gallery/dont-quit-2026.mp4", media: "video", poster: "gallery/dont-quit-2026-poster.png", fit: "contain" },
  { title: "Confucius", year: "2025", src: "gallery/confucius-2025.mp4", media: "video", poster: "gallery/confucius-2025-poster.png" },
  { title: "Kyrgyz proverb", year: "2025", src: "gallery/kyrgyz-proverb-2025.webp", media: "image" },
  { title: "Mustafa Öztürk", year: "2025", src: "gallery/mustafa-ozturk-2025.webp", media: "image" },
  { title: "Ted Lasso (fan poster)", year: "2025", src: "gallery/ted-lasso-2025.webp", media: "image" },
  { title: "Oppenheimer", year: "2023", src: "gallery/oppenheimer-2023.webp", media: "image" },
  { title: "Don’t worry", year: "2022", src: "gallery/dont-worry-2022.webp", media: "image" },
  { title: "Leo Tolstoy", year: "2022", src: "gallery/leo-tolstoy-2022.webp", media: "image" },
  { title: "Menimen Bol (music poster)", year: "2022", src: "gallery/menimen-bol-2022.webp", media: "image" },
];

export function FolioGallery() {
  return (
    <FolioShell>
      <Headline>Posters, graphic experiments and visual studies.</Headline>
      <ul className="mt-16 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.src} className="flex flex-col gap-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface-2)]">
              {it.media === "video" ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={it.poster ? `${basePath}/${it.poster}` : undefined}
                  aria-label={it.title}
                  className={it.fit === "contain" ? "size-full object-contain" : "size-full object-cover"}
                >
                  <source src={`${basePath}/${it.src}`} type="video/mp4" />
                </video>
              ) : (
                <Image src={`${basePath}/${it.src}`} alt={it.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px" className="object-cover" />
              )}
            </div>
            <p className="text-[length:var(--fs-body)] leading-[var(--lh-body)]">
              <span className="font-medium text-foreground">{it.title}</span>
              <span className="mx-2 text-faint-foreground">/</span>
              <span className="text-faint-foreground">{it.year}</span>
            </p>
          </li>
        ))}
      </ul>
    </FolioShell>
  );
}
