"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const qfontsStandalone = process.env.NEXT_PUBLIC_QFONTS_STANDALONE === "1";
  const [theme, setTheme] = useState<Theme>(qfontsStandalone ? "dark" : "light");

  const applyTheme = useCallback((nextTheme: Theme, persist = false) => {
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);

    if (persist) {
      window.localStorage.setItem("qarip-theme", nextTheme);
    }
  }, []);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("qarip-theme");
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const initialTheme: Theme =
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : qfontsStandalone || media.matches ? "dark" : "light";

    const frame = window.requestAnimationFrame(() => applyTheme(initialTheme));

    const handleSystemTheme = (event: MediaQueryListEvent) => {
      if (!qfontsStandalone && !window.localStorage.getItem("qarip-theme")) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };

    media.addEventListener("change", handleSystemTheme);

    return () => {
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", handleSystemTheme);
    };
  }, [applyTheme, qfontsStandalone]);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "light" ? "dark" : "light", true);
  }, [applyTheme, theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.key.toLowerCase() !== "d"
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.matches("input, textarea, select, [role='textbox']"))
      ) {
        return;
      }

      toggleTheme();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
