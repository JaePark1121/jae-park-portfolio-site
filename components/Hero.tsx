"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, FileDown, ArrowDown, ArrowUpRight } from "lucide-react";
import { copy, GITHUB, LINKEDIN, RESUME, NAME } from "@/lib/content";
import { Status } from "./ui";
import { useT } from "./Lang";

const btn = "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
const anchors: Record<string, string> = { qimeta: "#concept-canvas", "pdf-chat": "#pdf-chat", backend: "#pdf-chat-performance", notelearning: "#notelearning" };

export default function Hero() {
  const { t } = useT(); const h = copy.hero; const reduce = useReducedMotion();
  const fade = (d = 0) => (reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });
  return (
    <section id="top" className="hero-grid relative border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-5 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20">
        <motion.div {...fade()}>
          <p className="text-sm font-medium text-accent">{t(h.eyebrow)}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{NAME}</h1>
          <p className="mt-2 font-medium text-ink/80">{t(h.school)}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/90">{t(h.lead)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-ink text-white hover:bg-ink/90`}>{t(h.cta)} <ArrowDown size={15} /></a>
            <a href={RESUME} target="_blank" rel="noopener" className={`${btn} border border-line bg-white hover:border-accent`}><FileDown size={15} />{t(h.resume)}</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-mute">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Github size={15} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Linkedin size={15} />LinkedIn</a>
          </div>
        </motion.div>
        <motion.div {...fade(0.12)} className="self-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">{t(h.summary)}</p>
          <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            {h.facts.map((f, i) => (
              <li key={f.id}>
                <a href={anchors[f.id]} className="group flex gap-4 p-4 transition-colors hover:bg-wash sm:p-5">
                  <span className="mt-0.5 font-mono text-sm font-semibold text-accent">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold">{t(f.t)}</span><Status kind={f.s}>{t(f.sl)}</Status>
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-mute">{t(f.d)}</span>
                  </span>
                  <ArrowUpRight size={16} className="mt-1 shrink-0 text-mute transition-colors group-hover:text-accent" aria-hidden />
                </a>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
