"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
const STORAGE_KEY = "ahiyoyo_theme";
const SYSTEM_QUERY = "(prefers-color-scheme: dark)";

const validTheme = (value: string | null): Theme | null => (value === "light" || value === "dark" ? value : null);

function storedTheme(): Theme | null {
  try {
    return validTheme(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia?.(SYSTEM_QUERY).matches ? "dark" : "light";
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<Theme | null>(storedTheme);
  const [system, setSystem] = useState<Theme>(systemTheme);
  const theme = preference ?? system;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia?.(SYSTEM_QUERY);
    const changed = () => setSystem(query?.matches ? "dark" : "light");
    changed();
    query?.addEventListener("change", changed);
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) setPreference(storedTheme());
    };
    window.addEventListener("storage", sync);
    return () => {
      query?.removeEventListener("change", changed);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setPreference(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Le choix reste actif pour cette session.
    }
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
