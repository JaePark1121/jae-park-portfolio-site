"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { copy } from "@/lib/content";
import { useT } from "./Lang";

const links = copy.nav.links;

function LangToggle() {
  const { lang, setLang, t } = useT();
  return (
    <div role="group" aria-label={t(copy.nav.lang)} className="flex rounded-md border border-line p-0.5 text-xs font-medium">
      {(["en", "ko"] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}
          className={`rounded px-2 py-1 transition-colors ${lang === l ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>
          {l === "en" ? "EN" : "한국어"}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t } = useT();
  const [active, setActive] = useState(""); const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
        <a href="#top" className="font-semibold tracking-tight">Jae Park</a>
        <div className="flex items-center gap-2">
          <ul className="hidden gap-1 md:flex">
            {links.map(([id, l]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${active === id ? "bg-accent/10 text-accent" : "text-mute hover:text-ink"}`}>{t(l)}</a></li>)}
          </ul>
          <LangToggle />
          <button type="button" className="rounded-md p-1.5 md:hidden" aria-label={t(copy.nav.menu)} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      {open && <ul id="mobile-menu" className="border-t border-line bg-white px-4 py-2 md:hidden">
        {links.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2.5 text-sm">{t(l)}</a></li>)}</ul>}
    </header>
  );
}
