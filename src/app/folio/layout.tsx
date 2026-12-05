import type { Metadata } from "next";
import "@/design-system/tokens.css";

export const metadata: Metadata = {
  title: "Mirat Yerbolatov — Multidisciplinary Designer",
  description: "Product designer with a background in graphic design. Currently working at Mycar Group, Almaty.",
};

/** yemirades.com rebuilt on the design system, in the editorial rail layout (Layout C). */
export default function FolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="ds min-h-screen">{children}</div>;
}
