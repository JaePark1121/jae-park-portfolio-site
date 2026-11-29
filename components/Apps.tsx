"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { Section, Tag, Flow, Label, Status } from "./ui";
import Lightbox, { ShotButton } from "./Lightbox";
import { copy, shots } from "@/lib/content";
import { useT } from "./Lang";

export function NoteLearning() {
  const { t, lang } = useT(); const c = copy.nl;
  const [i, setI] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const n = shots.nl.length; const s = shots.nl[i];
  return (
    <Section id="notelearning" title={t(c.title)} sub={<span className="flex flex-wrap items-center gap-2"><Status kind="solo">{t({ en: "Built solo", ko: "단독 개발" })}</Status>{t(c.sub)}</span>}>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><Label>{t(c.problem)}</Label><p className="mt-2 text-ink/85">{t(c.problemText)}</p></div>
            <div><Label>{t(c.solution)}</Label><p className="mt-2 text-ink/85">{t(c.solutionText)}</p></div>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm text-mute sm:grid-cols-2">{c.features.map((f) => <li key={f.en} className="flex gap-2"><span className="text-accent">•</span>{t(f)}</li>)}</ul>
          <div className="mt-7 rounded-xl border border-line bg-white p-5">
            <Flow label={t(c.arch)} nodes={c.flow} />
            <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink/85"><span className="font-medium">{t(c.tech)}.</span> {t(c.techText)}</p>
            <p className="mt-3 flex gap-2 rounded-md bg-wash p-3 text-sm leading-relaxed text-mute"><Lightbulb size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{t(c.lesson)}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">{["Java", "Android SDK", "Android SpeechRecognizer", "OpenAI GPT-3.5 Turbo", "Firebase Authentication", "Firebase Realtime Database"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
        </div>
        <div className="flex flex-col items-center">
          <button type="button" onClick={() => setLb(i)} aria-label={`${t(copy.ui.enlarge)}: ${s.alt[lang]}`} className="rounded-2xl border border-line bg-wash p-4 transition-shadow hover:shadow-md">
            <Image src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} sizes="240px" className="h-auto w-[220px]" />
          </button>
          <p className="mt-3 min-h-[2.5rem] max-w-xs text-center text-sm text-mute" aria-live="polite">{s.caption[lang]}</p>
          <div className="mt-2 flex items-center gap-3">
            <button type="button" aria-label={t(c.prev)} onClick={() => setI((i - 1 + n) % n)} className="rounded-full border border-line p-2 hover:border-accent"><ChevronLeft size={16} /></button>
            {shots.nl.map((x, k) => <button type="button" key={x.src} aria-label={`${t(c.screen)} ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className="p-1"><span className={`block h-2 rounded-full transition-all ${k === i ? "w-6 bg-accent" : "w-2 bg-line"}`} /></button>)}
            <button type="button" aria-label={t(c.next)} onClick={() => setI((i + 1) % n)} className="rounded-full border border-line p-2 hover:border-accent"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
      <Lightbox shots={shots.nl} index={lb} onClose={() => setLb(null)} onIndex={(k) => { setLb(k); setI(k); }} />
    </Section>
  );
}

export function Moms() {
  const { t, lang } = useT(); const c = copy.moms;
  const [lb, setLb] = useState<number | null>(null);
  return (
    <Section id="moms" tone="wash" title={t(c.title)} sub={<span className="flex flex-wrap items-center gap-2"><Status kind="existing">{t({ en: "Team project", ko: "팀 프로젝트" })}</Status>{t(c.sub)}</span>}>
      <p className="max-w-3xl leading-relaxed text-ink/85">{t(c.intro)}</p>
      <p className="mt-4 max-w-3xl rounded-lg border border-line bg-white p-4 text-sm">{t(c.role)}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-line bg-white self-start"><table className="w-full text-left text-sm"><thead className="bg-wash text-xs text-mute"><tr><th className="p-3 font-medium">{t(c.found)}</th><th className="p-3 font-medium">{t(c.resp)}</th></tr></thead>
          <tbody>{c.rows.map(([a, b]) => <tr key={a.en} className="border-t border-line align-top"><td className="p-3 text-mute">{t(a)}</td><td className="p-3">{t(b)}</td></tr>)}</tbody></table></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{shots.moms.map((s, k) => <figure key={s.src}><ShotButton shot={s} onOpen={() => setLb(k)} sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw" /><figcaption className="mt-2 text-xs text-mute">{s.caption[lang]}</figcaption></figure>)}</div>
      </div>
      <p className="mt-6 text-xs text-mute">{t(c.note)}</p>
      <Lightbox shots={shots.moms} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </Section>
  );
}
