import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "wenshan02:appearancePreference";
const VALID_PREFERENCES = new Set(["auto", "day", "night"]);

function readThemeQuery() {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get("theme");
  return VALID_PREFERENCES.has(value) ? value : null;
}

function readStoredPreference() {
  if (typeof window === "undefined") return "auto";
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return VALID_PREFERENCES.has(value) ? value : "auto";
  } catch {
    return "auto";
  }
}

function resolveClockTheme(date = new Date()) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  return minutes >= 6 * 60 && minutes <= 18 * 60 + 29 ? "day" : "night";
}

function resolveTheme(preference, date = new Date()) {
  return preference === "auto" ? resolveClockTheme(date) : preference;
}

function applyTheme(theme, preference) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themePreference = preference;
  root.style.colorScheme = theme === "day" ? "light" : "dark";
}

const AppearanceContext = createContext(null);

export function AppearanceProvider({ children }) {
  const queryPreference = useMemo(() => readThemeQuery(), []);
  const [storedPreference, setStoredPreference] = useState(readStoredPreference);
  const effectivePreference = queryPreference || storedPreference;
  const [theme, setTheme] = useState(() => resolveTheme(effectivePreference));

  useEffect(() => {
    const update = () => {
      const nextTheme = resolveTheme(effectivePreference);
      setTheme(nextTheme);
      applyTheme(nextTheme, effectivePreference);
    };

    update();
    const interval = window.setInterval(update, 30 * 1000);
    return () => window.clearInterval(interval);
  }, [effectivePreference]);

  const setPreference = useCallback((nextPreference) => {
    if (!VALID_PREFERENCES.has(nextPreference)) return;
    setStoredPreference(nextPreference);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextPreference);
    } catch {
      // localStorage may be unavailable; keep the in-memory preference for this session.
    }
  }, []);

  const value = useMemo(
    () => ({
      theme,
      preference: storedPreference,
      effectivePreference,
      isUrlOverride: Boolean(queryPreference),
      setPreference,
    }),
    [theme, storedPreference, effectivePreference, queryPreference, setPreference]
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error("useAppearance 必须在 AppearanceProvider 内使用");
  return ctx;
}
