"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { Shot } from "@/lib/content";
import { useT } from "./Lang";

export function ShotButton({ shot, onOpen, sizes = "(min-width:768px) 50vw, 100vw", className = "", priority = false, crop = false }: { shot: Shot; onOpen: () => void; sizes?: string; className?: string; priority?: boolean; crop?: boolean }) {
  const { t, lang } = useT();
  return (
    <button type="button" onClick={onOpen} aria-label={`${t({ en: "Enlarge", ko: "크게 보기" })}: ${shot.alt[lang]}`}
      className={`group relative block w-full overflow-hidden rounded-lg border border-line bg-white ${crop ? "aspect-[16/10]" : ""} ${className}`}>
      <Image src={shot.src} alt={shot.alt[lang]} width={shot.w} height={shot.h} sizes={sizes} priority={priority}
        className={`${crop ? "h-full w-full object-cover object-top" : "h-auto w-full"} transition-transform duration-300 group-hover:scale-[1.015]`} />
      <span className="absolute right-2 top-2 rounded-md bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
        <Maximize2 size={14} />
      </span>
    </button>
  );
}

export default function Lightbox({ shots, index, onClose, onIndex }: { shots: Shot[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const { t, lang } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;

  // Remember what had focus, move focus into the dialog, and restore it on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const sb = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${sb}px`;
    return () => { document.body.style.overflow = ""; document.body.style.paddingRight = ""; prev?.focus(); };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const n = shots.length;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % n);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
      else if (e.key === "Tab" && ref.current) { // keep focus inside the dialog
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button"));
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [index, shots.length, onClose, onIndex]);

  if (index === null) return null;
  const s = shots[index];
  const btn = "absolute z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/25";
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={s.alt[lang]} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-3 sm:p-8" onClick={onClose}>
      <button type="button" aria-label={t({ en: "Close", ko: "닫기" })} onClick={onClose} className={`${btn} right-3 top-3`}><X size={20} /></button>
      {shots.length > 1 && <>
        <button type="button" aria-label={t({ en: "Previous", ko: "이전" })} onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + shots.length) % shots.length); }} className={`${btn} bottom-4 left-3 sm:bottom-auto`}><ChevronLeft size={20} /></button>
        <button type="button" aria-label={t({ en: "Next", ko: "다음" })} onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % shots.length); }} className={`${btn} bottom-4 right-3 sm:bottom-auto`}><ChevronRight size={20} /></button>
      </>}
      <figure className="flex max-h-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <Image key={s.src} src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} sizes="(min-width:1200px) 1150px, 100vw"
          className="h-auto max-h-[78vh] w-auto max-w-full rounded-md bg-white object-contain" />
        <figcaption className="mt-3 max-w-2xl px-10 text-center text-sm text-white/85">{s.caption[lang]} <span className="text-white/50">({index + 1}/{shots.length})</span></figcaption>
      </figure>
    </div>
  );
}
