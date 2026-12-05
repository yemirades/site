import { cn } from "@/lib/utils";
import { glyphs, type GlyphName } from "./tabler";

export type { GlyphName };

/**
 * Tabler icon on the 24px grid, drawn with currentColor. Filled glyphs are filled;
 * glyphs Tabler only draws as outline use a round 2px stroke (pass `strokeWidth`
 * to change it). Static trusted markup from tabler.ts.
 */
export function DsIcon({
  name,
  size = 16,
  strokeWidth = 2,
  className,
}: {
  name: GlyphName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const g = glyphs[name];
  const filled = g.k === "f";
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
      dangerouslySetInnerHTML={{ __html: g.d }}
    />
  );
}
