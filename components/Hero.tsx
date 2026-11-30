"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, FileDown, ArrowDown, ArrowUpRight } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME, NAME } from "@/lib/content";

const btn = "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
const things = [
  { href: "#qimeta", label: "AI and backend", title: "QiMeta internship",
    d: "I built Concept Canvas, a pipeline that turns hard concepts into text, images or scientific diagrams. It ended up in the real QiMeta product. I also built a PDF chat prototype and reworked its upload path to make it faster." },
  { href: "#notelearning", label: "An app of my own", title: "NoteLearning",
    d: "In high school I built an Android app that transcribes a lecture as it happens and summarizes it with GPT-3.5. I used it for my own classes." },
  { href: "#moms", label: "Front-end, with a team", title: "MOMS Group",
    d: "A website for a support group of mothers who lost children to gun violence. My teammate led the design; I worked on it with her and built the front-end." },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d = 0) => (reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });
  return (
    <section id="top" className="hero-grid relative border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-5 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20">
        <motion.div {...fade()}>
          <p className="text-sm font-medium text-accent">Statistics &amp; Machine Learning · Carnegie Mellon University</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{NAME}</h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink/90">
            <p>Hi, I&apos;m Jae. I&apos;ve always enjoyed taking an idea and figuring out how to actually build it.</p>
            <p>Sometimes that means getting AI models to explain things better, sometimes building an Android app from scratch, and sometimes working with a team to make a website easier to use. These are three projects I&apos;ve worked on, and what I learned building them.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-ink text-white hover:bg-ink/90`}>See my projects <ArrowDown size={15} /></a>
            <a href={RESUME} target="_blank" rel="noopener" className={`${btn} border border-line bg-white hover:border-accent`}><FileDown size={15} />Resume</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-mute">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Github size={15} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Linkedin size={15} />LinkedIn</a>
          </div>
        </motion.div>
        <motion.div {...fade(0.12)} className="self-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">What I&apos;ve built</p>
          <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            {things.map((f, i) => (
              <li key={f.href}>
                <a href={f.href} className="group flex gap-4 p-4 transition-colors hover:bg-wash sm:p-5">
                  <span className="mt-0.5 font-mono text-sm font-semibold text-accent">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-mute">{f.label}</span>
                    <span className="block font-semibold">{f.title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-mute">{f.d}</span>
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
