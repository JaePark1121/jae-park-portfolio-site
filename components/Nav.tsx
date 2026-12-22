"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";

const links: [string, string, string][] = [["qimeta", "QiMeta", "QiMeta"], ["notelearning", "NoteLearning", "NoteLearning"], ["moms", "MOMS Group", "MOMS Group"], ["contact", "Contact", "연락처"]];

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language / 언어" className="flex shrink-0 rounded-md border border-line p-0.5 text-xs font-medium">
      {([["en", "EN"], ["ko", "한국어"]] as const).map(([k, l]) => (
        <button key={k} type="button" lang={k} onClick={() => lang !== k && setLang(k)} aria-pressed={lang === k}
          className={`rounded px-2 py-1 transition-colors ${lang === k ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>{l}</button>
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
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow">{t("Skip to content", "본문으로 건너뛰기")}</a>
      <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
        <nav aria-label={t("Primary", "주 메뉴")} className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
          <a href="#top" className="font-semibold tracking-tight">Jae Park</a>
          <div className="flex items-center gap-2 sm:gap-3">
            <ul className="hidden gap-1 md:flex">
              {links.map(([id, en, ko]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors ${active === id ? "bg-accent/10 text-accent" : "text-mute hover:text-ink"}`}>{t(en, ko)}</a></li>)}
            </ul>
            <LangToggle />
            <button type="button" className="rounded-md p-1.5 md:hidden" aria-label={t("Toggle menu", "메뉴 열기/닫기")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </nav>
        {open && <ul id="mobile-menu" className="border-t border-line bg-white px-4 py-2 md:hidden">
          {links.map(([id, en, ko]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2.5 text-sm">{t(en, ko)}</a></li>)}</ul>}
      </header>
    </>
  );
}
