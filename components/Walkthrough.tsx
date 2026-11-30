"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { Shot } from "@/lib/content";
import Lightbox from "./Lightbox";
import { BrowserFrame, PhoneFrame } from "./ui";
import { useT } from "@/lib/i18n";

export type Step = { title: string; body: React.ReactNode; shot: Shot };

/**
 * Click-through product demo: numbered steps, a large real screenshot, and a short explanation per step.
 * "desktop" puts the screenshot in a browser frame; "phone" in a phone outline.
 */
export default function Walkthrough({ steps, kind = "desktop", frameLabel, ariaLabel }: { steps: Step[]; kind?: "desktop" | "phone"; frameLabel?: string; ariaLabel: string }) {
  const [i, setI] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion(); const { t } = useT();
  const n = steps.length; const s = steps[i];
  const go = (k: number) => setI((k + n) % n);
  const fade = reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } };

  const shot = (
    <button type="button" onClick={() => setLb(i)} aria-label={`${t("Enlarge", "크게 보기")}: ${s.shot.alt}`} className="group relative block w-full">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={i} {...fade} className={`relative w-full ${kind === "phone" ? "aspect-[720/1760]" : "aspect-[16/10]"}`}>
          <Image src={s.shot.src} alt={s.shot.alt} fill sizes={kind === "phone" ? "300px" : "(min-width:1024px) 720px, 100vw"} className={kind === "phone" ? "object-cover" : "object-contain object-top"} />
        </motion.div>
      </AnimatePresence>
      <span className="absolute right-2 top-2 rounded-md bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden><Maximize2 size={14} /></span>
    </button>
  );

  const controls = (
    <div className="flex items-center justify-between gap-3">
      <button type="button" onClick={() => go(i - 1)} className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-3 py-1.5 text-sm hover:border-accent"><ChevronLeft size={15} />{t("Back", "이전")}</button>
      <span className="text-xs text-mute tabular-nums">{t(`Step ${i + 1} of ${n}`, `${n}단계 중 ${i + 1}단계`)}</span>
      <button type="button" onClick={() => go(i + 1)} className="inline-flex items-center gap-1 rounded-md bg-ink px-3 py-1.5 text-sm text-white hover:bg-ink/90">{t("Next", "다음")}<ChevronRight size={15} /></button>
    </div>
  );

  const list = (
    <ol className="space-y-1" aria-label={ariaLabel}>
      {steps.map((x, k) => (
        <li key={k}>
          <button type="button" onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}
            className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${k === i ? "bg-white shadow-sm ring-1 ring-line" : "hover:bg-white/60"}`}>
            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${k === i ? "bg-accent text-white" : "bg-line text-mute"}`}>{k + 1}</span>
            <span className="min-w-0">
              <span className={`block text-sm font-medium ${k === i ? "text-ink" : "text-mute"}`}>{x.title}</span>
              {k === i && <span className="mt-1 block text-sm leading-relaxed text-ink/80">{x.body}</span>}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="rounded-2xl border border-line bg-wash/70 p-3 sm:p-5">
      {kind === "phone" ? (
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,300px)_1fr] md:gap-10">
          <div className="mx-auto w-full max-w-[210px] md:sticky md:top-20 md:max-w-[280px]">
            <PhoneFrame>{shot}</PhoneFrame>
          </div>
          <div className="space-y-4">{list}{controls}</div>
        </div>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="order-2 space-y-4 lg:order-1">{list}{controls}</div>
          <div className="order-1 lg:order-2"><BrowserFrame label={frameLabel}>{shot}</BrowserFrame></div>
        </div>
      )}
      <Lightbox shots={steps.map((x) => ({ ...x.shot, caption: x.title }))} index={lb} onClose={() => setLb(null)} onIndex={(k) => { setLb(k); setI(k); }} />
    </div>
  );
}
