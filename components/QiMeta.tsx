"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Pause, ShieldCheck, RotateCcw } from "lucide-react";
import { Section, Status, Tag, Flow, Label } from "./ui";
import Lightbox, { ShotButton } from "./Lightbox";
import { copy, perf, shots } from "@/lib/content";
import { useT } from "./Lang";

const combined = (r: (typeof perf)[number]) => +(r.upload + r.summary).toFixed(1);
const afterRange = [Math.min(...perf.map(combined)), Math.max(...perf.map(combined))];
const beforeRange = [Math.min(...perf.map((r) => r.before)), Math.max(...perf.map((r) => r.before))];
const repStyle: Record<string, string> = {
  text: "border-slate-300 bg-slate-100 text-slate-700",
  image: "border-teal/40 bg-teal/10 text-teal",
  diagram: "border-accent/40 bg-accent/10 text-accent",
};

function Badges({ list }: { list: [string, { en: string; ko: string }][] }) {
  const { t } = useT();
  return <>{list.map(([k, l]) => <Status key={k} kind={k}>{t(l)}</Status>)}</>;
}

function Overview() {
  const { t } = useT(); const q = copy.qimeta;
  return (
    <div className="mb-16">
      <p className="mb-3 text-sm font-semibold">{t(q.tableTitle)}</p>
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="hidden bg-wash text-xs text-mute sm:table-header-group"><tr>{q.cols.map((c) => <th key={c.en} className="px-4 py-2.5 font-medium">{t(c)}</th>)}</tr></thead>
          <tbody>
            {q.rows.map((r) => (
              <tr key={r.href} className="block border-t border-line px-4 py-3 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                <td className="block font-semibold sm:table-cell sm:px-4 sm:py-3"><a href={r.href} className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">{t(r.w)}</a></td>
                <td className="block text-mute sm:table-cell sm:px-4 sm:py-3">{t(r.r)}</td>
                <td className="mt-1.5 block sm:mt-0 sm:table-cell sm:px-4 sm:py-3"><Status kind={r.s}>{t(r.sl)}</Status></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-mute"><Status kind="existing">{t({ en: "Existing", ko: "기존 기능" })}</Status> <span className="ml-1">{t(q.existing)}</span></p>
    </div>
  );
}

function ConceptCanvas() {
  const { t, lang } = useT(); const c = copy.canvas; const reduce = useReducedMotion();
  const [step, setStep] = useState(0); const [play, setPlay] = useState(false);
  const [lb, setLb] = useState<number | null>(null); const [rep, setRep] = useState(2);
  const [loop, setLoop] = useState(0);
  const steps = c.steps;
  useEffect(() => { if (!play || reduce) return; const id = setInterval(() => setStep((s) => (s + 1) % steps.length), 2600); return () => clearInterval(id); }, [play, reduce, steps.length]);
  useEffect(() => { if (step !== 3 || reduce) return; const id = setInterval(() => setLoop((l) => (l + 1) % 4), 1000); return () => clearInterval(id); }, [step, reduce]);
  const r = c.reps[rep];
  return (
    <div id="concept-canvas" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{c.title}</h3><Badges list={c.badges} /></div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {[[c.problem, c.problemText], [c.built, c.builtText], [c.hard, c.hardText]].map(([h, d], i) => (
          <div key={i} className={`rounded-xl border bg-white p-5 ${i === 2 ? "border-accent/40" : "border-line"}`}>
            <Label>{t(h)}</Label><p className="mt-2 text-sm leading-relaxed text-ink/85">{t(d)}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-xl border border-line bg-white p-5">
          <div className="flex items-center justify-between"><p className="text-sm font-semibold">{t(c.pipeline)}</p>
            {!reduce && <button type="button" onClick={() => setPlay(!play)} aria-pressed={play} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-accent hover:bg-accent/10">{play ? <Pause size={14} /> : <Play size={14} />}{t(play ? c.pause : c.play)}</button>}</div>
          <ol className="mt-4 space-y-1">{steps.map((s, i) => (
            <li key={i}><button type="button" onClick={() => { setStep(i); setPlay(false); }} aria-current={step === i ? "step" : undefined}
              className={`relative w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${step === i ? "bg-accent/10 font-medium text-accent" : "hover:bg-wash"}`}>
              {step === i && <motion.span layoutId="stepbar" className="absolute inset-y-1 left-0 w-0.5 rounded bg-accent" />}{i + 1}. {t(s.t)}</button></li>))}</ol>
          <p className="mt-4 min-h-[5rem] border-t border-line pt-4 text-sm leading-relaxed text-mute" aria-live="polite">{t(steps[step].d)}</p>
          {step === 3 && <div className="mt-1">
            <Flow label={t(c.loopLabel)} active={reduce ? undefined : loop} nodes={c.loop} />
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-mute"><RotateCcw size={12} aria-hidden />{t({ en: "Repeats until the diagram compiles", ko: "컴파일에 성공할 때까지 반복" })}</p>
          </div>}
        </div>

        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-sm font-semibold">{t(c.repTitle)}</p>
          <div role="tablist" aria-label={t(c.repTitle)} className="mt-3 flex flex-wrap gap-2">
            {c.reps.map((x, i) => <button key={x.c} type="button" role="tab" id={`rep-${x.c}`} aria-controls="rep-panel" aria-selected={rep === i} onClick={() => setRep(i)}
              className={`rounded-md border px-3 py-1.5 text-sm font-medium transition ${repStyle[x.c]} ${rep === i ? "ring-2 ring-current ring-offset-1" : "opacity-60 hover:opacity-100"}`}>{t(x.k)}</button>)}
          </div>
          <div id="rep-panel" role="tabpanel" aria-labelledby={`rep-${r.c}`}>
            <p className="mt-3 text-sm text-mute"><span className="font-medium text-ink">{t(c.useWhen)}:</span> {t(r.d)}</p>
            <div className="mt-4"><ShotButton shot={shots.qimeta[r.shot]} onOpen={() => setLb(r.shot)} sizes="(min-width:1024px) 34vw, 100vw" /></div>
            <p className="mt-2 text-xs text-mute">{shots.qimeta[r.shot].caption[lang]}</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="text-sm font-semibold">{t(c.evidence)}</p><p className="text-xs text-mute">{t(c.evidenceSub)}</p></div>
        <figure className="mt-3"><ShotButton shot={shots.qimeta[0]} onOpen={() => setLb(0)} sizes="(min-width:1152px) 1100px, 100vw" /><figcaption className="mt-2 text-xs text-mute">{shots.qimeta[0].caption[lang]}</figcaption></figure>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4].map((k) => <figure key={k}><ShotButton shot={shots.qimeta[k]} onOpen={() => setLb(k)} crop sizes="(min-width:1152px) 550px, (min-width:640px) 50vw, 100vw" /><figcaption className="mt-2 text-xs text-mute">{shots.qimeta[k].caption[lang]}</figcaption></figure>)}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-1.5">{["OpenAI", "Claude (Opus)", "LaTeX/TikZ", "AI image generation", "Self-healing compile loop"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
      <Lightbox shots={shots.qimeta} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}

function PdfChat() {
  const { t } = useT(); const p = copy.pdf; const reduce = useReducedMotion();
  const [view, setView] = useState<"before" | "after">("after"); const [table, setTable] = useState(false);
  const max = 26;
  const bar = (w: number, d = 0) => (reduce ? { style: { width: `${w}%` } } : { initial: { width: 0 }, whileInView: { width: `${w}%` }, viewport: { once: true }, transition: { duration: 0.6, delay: d } });
  return (
    <div id="pdf-chat" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3><Badges list={p.badges} /></div>
      <p className="mt-3 max-w-3xl leading-relaxed text-ink/85">{t(p.intro)}</p>

      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">{t(p.arch)}</p>
          <div className="flex rounded-md border border-line p-0.5 text-sm">{(["before", "after"] as const).map((v) => <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`rounded px-3 py-1 transition-colors ${view === v ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>{t(p[v])}</button>)}</div></div>
        <div className="mt-5 space-y-5">
          {view === "before" ? <Flow nodes={p.beforeFlow} /> : <>
            <Flow label={t(p.upload)} nodes={p.uploadFlow} />
            <div className="grid gap-5 lg:grid-cols-2"><Flow label={t(p.summary)} nodes={p.summaryFlow} /><Flow label={t(p.qa)} nodes={p.qaFlow} /></div></>}
        </div>
        <p className={`mt-5 rounded-md p-3 text-sm leading-relaxed ${view === "before" ? "bg-amber-50 text-amber-900" : "bg-accent/5 text-ink/85"}`}>{t(view === "before" ? p.beforeNote : p.afterNote)}</p>
      </div>

      <div id="pdf-chat-performance" className="mt-6 scroll-mt-20 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">{t(p.perfTitle)}</p>
          <button type="button" onClick={() => setTable(!table)} aria-pressed={table} className="rounded-md px-2 py-1 text-sm text-accent hover:bg-accent/10">{t(table ? p.showChart : p.showTable)}</button></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-wash p-4"><p className="text-xs text-mute">{t(p.beforeLabel)}</p><p className="mt-1 text-3xl font-semibold tracking-tight text-ink/70">{beforeRange[0].toFixed(1)}–{beforeRange[1].toFixed(1)}s</p></div>
          <div className="rounded-lg bg-accent/5 p-4"><p className="text-xs text-mute">{t(p.afterLabel)}</p><p className="mt-1 text-3xl font-semibold tracking-tight text-accent">{afterRange[0].toFixed(1)}–{afterRange[1].toFixed(1)}s</p></div>
        </div>
        {table ? (
          <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm tabular-nums"><caption className="sr-only">{t(p.perfTitle)}</caption>
            <thead className="text-xs text-mute"><tr>{p.th.map((h) => <th key={h.en} className="py-2 pr-4 font-medium">{t(h)}</th>)}</tr></thead>
            <tbody>{perf.map((r) => <tr key={r.pages} className="border-t border-line"><td className="py-2">{r.pages}</td><td>{r.before.toFixed(1)}s</td><td>{r.upload.toFixed(1)}s</td><td>{r.summary.toFixed(1)}s</td><td className="font-medium">{combined(r).toFixed(1)}s</td></tr>)}</tbody></table></div>
        ) : (
          <div className="mt-5 space-y-4" role="img" aria-label={t(p.chartAria)}>
            {perf.map((r) => (
              <div key={r.pages} className="grid grid-cols-[3.75rem_1fr] items-center gap-3 text-xs tabular-nums">
                <span className="text-mute">{r.pages} {t(p.pages)}</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2"><motion.div {...bar((r.before / max) * 100)} className="h-3 rounded-sm bg-slate-300" /><span className="shrink-0">{r.before.toFixed(1)}s</span></div>
                  <div className="flex items-center gap-2"><motion.div {...bar((combined(r) / max) * 100, 0.1)} className="flex h-3 overflow-hidden rounded-sm"><span className="bg-teal" style={{ width: `${(r.upload / combined(r)) * 100}%` }} /><span className="flex-1 bg-accent" /></motion.div><span className="shrink-0">{r.upload.toFixed(1)} + {r.summary.toFixed(1)}s</span></div>
                </div>
              </div>))}
            <p className="flex flex-wrap gap-4 text-xs text-mute"><span><i className="mr-1 inline-block h-2 w-2 bg-slate-300" />{t(p.beforeLabel)}</span><span><i className="mr-1 inline-block h-2 w-2 bg-teal" />{t(p.afterUp)}</span><span><i className="mr-1 inline-block h-2 w-2 bg-accent" />{t(p.afterSum)}</span></p>
          </div>)}
        <p className="mt-5 rounded-md bg-wash p-3 text-xs leading-relaxed text-mute">{t(p.caveat)}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{["Django", "PostgreSQL", "AWS S3 (presigned POST)", "OpenAI Assistants API", "File Search", "GPT-4o", "PyMuPDF", "Locust"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
    </div>
  );
}

function TeacherStudent() {
  const { t } = useT(); const s = copy.ts;
  return (
    <div id="teacher-student" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{t(s.title)}</h3><Status kind="prototype">{t(s.badge)}</Status></div>
      <p className="mt-2 max-w-3xl text-ink/85">{t(s.intro)}</p>
      <div className="mt-5 grid gap-6 rounded-xl border border-line bg-white p-5 lg:grid-cols-[1.4fr_1fr]">
        <Flow label={t(s.model)} nodes={s.flow} />
        <div><p className="mb-2 text-xs font-medium text-mute">{t(s.did)}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink/85">{s.items.map((x) => <li key={x.en}>{t(x)}</li>)}</ul></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{["Django", "PostgreSQL", "django-allauth"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
    </div>
  );
}

export default function QiMeta() {
  const { t } = useT(); const q = copy.qimeta;
  return (
    <Section id="qimeta" tone="wash" title={t(q.title)} sub={t(q.sub)}>
      <Overview />
      <div className="space-y-24"><ConceptCanvas /><PdfChat /><TeacherStudent /></div>
      <p className="mt-16 flex gap-2 rounded-lg border border-line bg-white p-4 text-sm text-mute"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />{t(q.confidential)}</p>
    </Section>
  );
}
