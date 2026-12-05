import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

// Page settings: quick read (the Experience switch), the theme (the nav toggle),
// and reduced motion, which follows the visitor's system setting.
export type FlagKey = "quick-read" | "dark-theme" | "reduce-motion";

type Flags = Record<FlagKey, boolean>;

type FlagContextValue = {
  flags: Flags;
  setFlag: (key: FlagKey, value: boolean) => void;
};

const FlagContext = createContext<FlagContextValue | null>(null);

const STORAGE_KEY = "portfolio-flags";

function initialFlags(): Flags {
  const media = (q: string) => typeof window !== "undefined" && window.matchMedia(q).matches;
  const defaults: Flags = {
    "quick-read": false,
    // The inline script in index.html applies the theme before paint; read what it decided.
    "dark-theme": typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
    "reduce-motion": media("(prefers-reduced-motion: reduce)"),
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Flags>;
    return { ...defaults, "quick-read": saved["quick-read"] ?? defaults["quick-read"] };
  } catch {
    return defaults;
  }
}

export function FlagProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState<Flags>(initialFlags);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", flags["dark-theme"]);
    root.classList.toggle("reduce-motion", flags["reduce-motion"]);
    root.style.colorScheme = flags["dark-theme"] ? "dark" : "light";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(flags));
      localStorage.setItem("theme", flags["dark-theme"] ? "dark" : "light");
    } catch {
      /* private mode: flags still work for this visit */
    }
  }, [flags]);

  const value = useMemo<FlagContextValue>(
    () => ({ flags, setFlag: (key, v) => setFlags((f) => ({ ...f, [key]: v })) }),
    [flags],
  );

  return <FlagContext.Provider value={value}>{children}</FlagContext.Provider>;
}

export function useFlags() {
  const ctx = useContext(FlagContext);
  if (!ctx) throw new Error("useFlags must be used inside FlagProvider");
  return ctx;
}
