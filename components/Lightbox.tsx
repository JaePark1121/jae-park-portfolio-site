"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Shot } from "@/lib/content";
import { useT } from "@/lib/i18n";

/** Full-screen screenshot viewer. Keyboard: Esc closes, arrows move. Focus is trapped and restored. */
export default function Lightbox({ shots, index, onClose, onIndex }: { shots: Shot[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const { t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;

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
      else if (e.key === "ArrowRight" && n > 1) onIndex((index + 1) % n);
      else if (e.key === "ArrowLeft" && n > 1) onIndex((index - 1 + n) % n);
      else if (e.key === "Tab" && ref.current) {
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
  const tall = s.h > s.w * 1.4;
  const btn = "absolute z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/25";
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={s.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-3 sm:p-8" onClick={onClose}>
      <button type="button" aria-label={t("Close", "닫기")} onClick={onClose} className={`${btn} right-3 top-3`}><X size={20} /></button>
      {shots.length > 1 && <>
        <button type="button" aria-label={t("Previous", "이전")} onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + shots.length) % shots.length); }} className={`${btn} bottom-4 left-3 sm:bottom-auto`}><ChevronLeft size={20} /></button>
        <button type="button" aria-label={t("Next", "다음")} onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % shots.length); }} className={`${btn} bottom-4 right-3 sm:bottom-auto`}><ChevronRight size={20} /></button>
      </>}
      <figure className={`flex max-h-full max-w-6xl flex-col items-center ${tall && s.w > 1000 ? "overflow-y-auto" : ""}`} onClick={(e) => e.stopPropagation()}>
        <Image key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width:1200px) 1150px, 100vw"
          className={`h-auto rounded-md bg-white ${tall && s.w > 1000 ? "w-[min(100%,900px)]" : "max-h-[80vh] w-auto max-w-full object-contain"}`} />
        <figcaption className="mt-3 max-w-2xl px-10 text-center text-sm text-white/85">{s.caption || s.alt} {shots.length > 1 && <span className="text-white/50">({index + 1}/{shots.length})</span>}</figcaption>
      </figure>
    </div>
  );
}
