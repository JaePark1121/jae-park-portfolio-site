"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { L, Lang } from "@/lib/content";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const KEY = "lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en"); // English is the default and what the server renders
  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s === "ko" || s === "en") setLangState(s); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem(KEY, l); } catch {} }, []);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

/** Returns the current language and a translator for bilingual strings. */
export function useT() {
  const { lang, setLang } = useContext(Ctx);
  const t = useCallback((l: L) => l[lang], [lang]);
  return { lang, setLang, t };
}
