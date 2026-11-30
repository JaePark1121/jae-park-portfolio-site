"use client";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

export type Lang = "en" | "ko";
/** A piece of copy in both languages. */
export type L<T = React.ReactNode> = { en: T; ko: T };

const KEY = "lang";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * English is the default (and what's prerendered). Switching language only swaps text in place:
 * nothing remounts, so galleries, tabs and walkthrough steps keep their state. Because Korean and
 * English text have different heights, we pin whatever is at the top of the viewport and scroll by
 * the difference, so the reader stays on the same spot.
 */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  const anchor = useRef<{ el: Element; top: number } | null>(null);

  useEffect(() => {
    try { if (localStorage.getItem(KEY) === "ko") set("ko"); } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    if (typeof document !== "undefined" && window.scrollY > 0) {
      const el = document.elementFromPoint(window.innerWidth / 2, 96);
      if (el) anchor.current = { el, top: el.getBoundingClientRect().top };
    }
    set(l);
    try { localStorage.setItem(KEY, l); } catch {}
  }, []);

  useIso(() => {
    document.documentElement.lang = lang;
    const a = anchor.current; anchor.current = null;
    if (a && a.el.isConnected) {
      const d = a.el.getBoundingClientRect().top - a.top;
      if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: "instant" as ScrollBehavior });
    }
  }, [lang]);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() { return useContext(Ctx); }

/** `t(en, ko)` for inline copy, `p({en, ko})` for copy stored in data. */
export function useT() {
  const { lang } = useContext(Ctx);
  const t = <T,>(en: T, ko: T): T => (lang === "ko" ? ko : en);
  const p = <T,>(l: L<T>): T => l[lang];
  return { lang, t, p };
}
