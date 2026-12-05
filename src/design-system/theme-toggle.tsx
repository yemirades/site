"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";
import { DsIcon } from "./icon";

/**
 * Light/dark switch: a button with icon and word. It shows the mode it switches to:
 * moon + "tün" (night) in light, sun + "kün" (day) in dark. Both variants are rendered and
 * swapped by the data-theme attribute on <html> so server and client markup match.
 */
export function ThemeToggle({ size = "compact" }: { size?: "compact" | "default" }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button variant="tertiary" size={size} onClick={toggleTheme} aria-label={theme === "dark" ? "Жарық тақырыпқа ауысу (kün)" : "Қараңғы тақырыпқа ауысу (tün)"}>
      <span className="flex items-center gap-1.5 font-semibold [[data-theme=dark]_&]:hidden">
        <DsIcon name="moon" size={16} /> tün
      </span>
      <span className="hidden items-center gap-1.5 font-semibold [[data-theme=dark]_&]:flex">
        <DsIcon name="sun" size={16} /> kün
      </span>
    </Button>
  );
}
