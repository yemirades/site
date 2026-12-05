import type { Metadata } from "next";
import "@/design-system/tokens.css";

export const metadata: Metadata = {
  title: "Design system",
  description: "Tokens and page blocks. A sample page assembled only from blocks.",
};

export default function DsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="ds min-h-screen">{children}</div>;
}
