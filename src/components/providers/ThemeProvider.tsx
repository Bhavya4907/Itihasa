"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

type ReadingTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ReadingTheme;
  locale: string;
  toggleTheme: () => void;
  setLocale: (locale: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  locale: "en",
  toggleTheme: () => {},
  setLocale: () => {},
});

const PREFS_EVENT = "itihasa-prefs-change";

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function getThemeSnapshot(): ReadingTheme {
  const val = window.localStorage.getItem("itihasa-theme");
  return val === "dark" ? "dark" : "light";
}

function getLocaleSnapshot(): string {
  return window.localStorage.getItem("itihasa-locale") || "en";
}

function getServerThemeSnapshot(): ReadingTheme {
  return "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<ReadingTheme>(
    subscribePrefs,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const locale = useSyncExternalStore(subscribePrefs, getLocaleSnapshot, () => "en");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: ReadingTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("itihasa-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, [theme]);

  const setLocale = useCallback((nextLocale: string) => {
    window.localStorage.setItem("itihasa-locale", nextLocale);
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, locale, toggleTheme, setLocale }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeSettings() {
  return useContext(ThemeContext);
}
