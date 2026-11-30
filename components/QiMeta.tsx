"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown, ArrowLeft, ArrowUp, ShieldCheck, Type, ImageIcon, Shapes, Maximize2, ChevronDown, RotateCcw } from "lucide-react";
import { Section, Status, Tag, Flow, Label, Prose, BrowserFrame } from "./ui";
import Walkthrough from "./Walkthrough";
import Lightbox from "./Lightbox";
import { perf, proto, product, type Shot } from "@/lib/content";

/* ---------- Concept Canvas: my prototype ---------- */

const inputSteps = [
  { title: "Start with a concept or a paragraph", shot: proto.start,
    body: "This is the prototype I built on my own. You type in a single concept or paste a whole paragraph, and choose the student's background." },
  { title: "Paste in an article", shot: proto.article,
    body: "Here I pasted in a materials-science abstract, the kind of text where a student gets stuck on a few terms. The pipeline picks out those key terms and explains each one using the article's context." },
  { title: "Choose the grade level", shot: proto.grade,
    body: "You can also choose a grade from 1 to 12, to say who the explanation is for." },
];

const outputs = [
  { key: "Text", icon: Type, shot: proto.text,
    body: "Sometimes words are enough. You can always override what the pipeline picked. Here I switched photosynthesis back to a plain text explanation (option C), and Undo brings the diagram back." },
  { key: "Image", icon: ImageIcon, shot: proto.image,
    body: "For the Grand Canyon, what it looks like is the whole point, so the pipeline chose an AI-generated image (A) and explained why." },
  { key: "Diagram", icon: Shapes, shot: proto.diagram,
    body: "For photosynthesis, the pipeline chose a diagram (B) because the inputs, outputs and the reaction matter. Claude writes the diagram as LaTeX/TikZ code, and that code is rendered into the picture. The box on the left lets you ask for changes and regenerate." },
] as const;

function OutputSelector() {
  const [k, setK] = useState(2); const [lb, setLb] = useState(false);
  const reduce = useReducedMotion(); const o = outputs[k];
  return (
    <div className="rounded-2xl border border-line bg-wash/70 p-3 sm:p-5">
      <div role="tablist" aria-label="Output type" className="grid grid-cols-3 gap-2 sm:gap-3">
        {outputs.map((x, i) => {
          const Icon = x.icon; const on = i === k;
          return (
            <button key={x.key} type="button" role="tab" id={`out-${x.key}`} aria-selected={on} aria-controls="out-panel" onClick={() => setK(i)}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-3 text-sm font-semibold transition-colors sm:flex-row sm:gap-2 sm:py-4 sm:text-base ${on ? "border-accent bg-white text-accent shadow-sm" : "border-transparent bg-white/60 text-mute hover:bg-white hover:text-ink"}`}>
              <Icon size={20} aria-hidden />{x.key}
            </button>
          );
        })}
      </div>
      <div id="out-panel" role="tabpanel" aria-labelledby={`out-${o.key}`} className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <BrowserFrame label="My Prototype — Before Integration">
          <button type="button" onClick={() => setLb(true)} aria-label={`Enlarge: ${o.shot.alt}`} className="group relative block w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={k} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } })} className="relative aspect-[16/10] w-full">
                <Image src={o.shot.src} alt={o.shot.alt} fill sizes="(min-width:1024px) 720px, 100vw" className="object-contain object-top" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute right-2 top-2 rounded-md bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden><Maximize2 size={14} /></span>
          </button>
        </BrowserFrame>
        <div>
          <p className="text-lg font-semibold">{o.key}</p>
          <p className="mt-2 leading-relaxed text-ink/85">{o.body}</p>
        </div>
      </div>
      <Lightbox shots={[{ ...o.shot, caption: `${o.key} output in my prototype` }]} index={lb ? 0 : null} onClose={() => setLb(false)} onIndex={() => {}} />
    </div>
  );
}

const productSteps = [
  { title: "The QiMeta website", shot: product.dashboard,
    body: "This is the actual QiMeta product, where students and teachers work with articles. I didn't build this platform. It already existed when I joined." },
  { title: "Concept Canvas, inside QiMeta", shot: product.canvas,
    body: "The same idea as my prototype: describe what you want explained and pick a grade level. It looks different because it was restyled to match the rest of QiMeta." },
  { title: "It decides text is enough", shot: product.text,
    body: "Asked to explain palinopsia, it gave a definition and said why words were enough here (option C)." },
  { title: "Switching to a diagram", shot: product.generating,
    body: "Clicking B (Diagram) starts diagram generation, with a progress bar while it runs." },
  { title: "The finished diagram", shot: product.diagram,
    body: "The generated diagram sits next to the definition, with the same box for asking for changes and regenerating." },
];

function Compare() {
  const [lb, setLb] = useState<number | null>(null);
  const pair: Shot[] = [{ ...proto.diagram, caption: "My Prototype — Before Integration" }, { ...product.diagram, caption: "Integrated into QiMeta — Actual Product" }];
  const card = (s: Shot, i: number, label: React.ReactNode) => (
    <figure className="min-w-0 flex-1">
      <figcaption className="mb-2">{label}</figcaption>
      <BrowserFrame>
        <button type="button" onClick={() => setLb(i)} aria-label={`Enlarge: ${s.alt}`} className="relative block aspect-[16/10] w-full">
          <Image src={s.src} alt={s.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-contain object-top" />
        </button>
      </BrowserFrame>
    </figure>
  );
  return (
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {card(pair[0], 0, <Status kind="solo">My Prototype — Before Integration</Status>)}
      <ArrowRight className="hidden shrink-0 text-mute md:block" aria-hidden /><ArrowDown className="mx-auto shrink-0 text-mute md:hidden" aria-hidden />
      {card(pair[1], 1, <Status kind="integrated">Integrated into QiMeta — Actual Product</Status>)}
      <Lightbox shots={pair} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}

type Actor = "openai" | "claude" | "render" | "pipeline";
const actorStyle: Record<Actor, string> = {
  openai: "border-emerald-300 bg-emerald-50 text-emerald-800",
  claude: "border-orange-300 bg-orange-50 text-orange-800",
  render: "border-slate-300 bg-slate-100 text-slate-700",
  pipeline: "border-accent/40 bg-accent/10 text-accent",
};
const pipeline: { actor: Actor; who: string; title: string; body: string }[] = [
  { actor: "openai", who: "OpenAI", title: "Find the important terms",
    body: "When an article comes in, it's stored and indexed for RAG (that part of QiMeta already existed), and OpenAI picks out the terms a student is likely to need help with." },
  { actor: "pipeline", who: "Article context", title: "Explain them in context",
    body: "Each explanation is grounded in the article, so a term is explained the way that text actually uses it." },
  { actor: "pipeline", who: "Pipeline", title: "Choose text, image or diagram",
    body: "The pipeline decides which representation fits the concept best and shows a short reason. The student can always switch it." },
  { actor: "openai", who: "OpenAI", title: "Prepare instructions for the diagram",
    body: "If a diagram is the right choice, OpenAI turns the concept and its context into instructions for Claude." },
  { actor: "claude", who: "Claude", title: "Write the diagram as LaTeX/TikZ",
    body: "I picked Claude for this step through my own testing: it wrote the most dependable diagram code." },
  { actor: "render", who: "LaTeX renderer", title: "Render it",
    body: "The code is passed to a LaTeX rendering library, which turns it into the image the student sees." },
  { actor: "openai", who: "OpenAI → Claude", title: "If rendering fails, fix it and render again",
    body: "I didn't assume generated code would work. When rendering fails, the error goes back through OpenAI, which interprets it and explains the problem to Claude. Claude revises the code, and it's rendered again." },
];

function Pipeline() {
  const [open, setOpen] = useState(6);
  return (
    <ol className="space-y-2" aria-label="Concept Canvas pipeline">
      {pipeline.map((s, i) => {
        const on = open === i; const loop = i === pipeline.length - 1;
        return (
          <li key={i}>
            <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on}
              className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${on ? "border-line bg-white shadow-sm" : "border-transparent hover:bg-white/70"} ${loop ? "ring-1 ring-orange-200" : ""}`}>
              <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${on ? "bg-accent text-white" : "bg-line text-mute"}`}>{loop ? <RotateCcw size={13} aria-hidden /> : i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-medium">{s.title}</span>
                  <Tag className={actorStyle[s.actor]}>{s.who}</Tag>
                </span>
                {on && <span className="mt-1.5 block text-sm leading-relaxed text-ink/80">{s.body}</span>}
              </span>
              <ChevronDown size={16} className={`mt-1 shrink-0 text-mute transition-transform ${on ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function HealingLoop() {
  const node = (t: string, d: string, c: string) => <div className={`rounded-md border px-3 py-2 text-sm ${c}`}><div className="font-medium">{t}</div><div className="text-xs opacity-80">{d}</div></div>;
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <p className="text-sm font-semibold">The self-healing loop I designed</p>
      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {node("Claude", "writes or revises the TikZ", actorStyle.claude)}
        <ArrowRight size={14} className="text-mute" aria-hidden />
        {node("Render", "LaTeX rendering library", actorStyle.render)}
        <span className="flex justify-center text-xs text-mute"><ArrowUp size={14} className="mr-1" aria-hidden />back to Claude</span>
        <span />
        <span className="flex justify-center text-xs text-mute"><ArrowDown size={14} className="mr-1" aria-hidden />rendering fails</span>
        <span className="col-span-2 flex items-center justify-end gap-1 text-right text-xs text-mute"><ArrowLeft size={14} aria-hidden />explains the problem</span>
        {node("OpenAI", "interprets the error", actorStyle.openai)}
      </div>
      <p className="mt-3 text-xs text-mute">If it renders, the diagram goes to the student. If not, the error guides the next revision.</p>
    </div>
  );
}

function ConceptCanvas() {
  return (
    <div id="concept-canvas" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Concept Canvas</h3><Status kind="solo">Built independently</Status><Status kind="integrated">Integrated into QiMeta</Status></div>
      <p className="mt-3 text-lg font-medium">Building an AI pipeline that knows when and how to explain</p>
      <p className="mt-1 max-w-3xl text-mute">Using different models for what they do best, with a feedback loop to make generated diagrams more reliable.</p>

      <div className="mt-10">
        <Label>My Prototype — Before Integration</Label>
        <p className="mt-2 max-w-3xl text-ink/85">Click through the steps. These are screenshots of the prototype I built myself, before it went into the product.</p>
        <div className="mt-5"><Walkthrough steps={inputSteps} ariaLabel="Prototype input steps" frameLabel="My Prototype — Before Integration" /></div>
        <p className="mt-8 text-lg font-semibold">Then it picks how to explain each term</p>
        <p className="mt-1 max-w-3xl text-ink/85">This is the part I cared about most. Each concept can come back as text, an image or a scientific diagram. Try all three:</p>
        <div className="mt-4"><OutputSelector /></div>
      </div>

      <div className="mt-12">
        <p className="text-lg font-semibold">How the pipeline works</p>
        <p className="mt-1 max-w-3xl text-ink/85">Each model does the part it&apos;s good at, and nothing assumes the generated code will work. Open a step for the details.</p>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Pipeline />
          <div className="space-y-4">
            <HealingLoop />
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-sm font-semibold">What I learned from building it</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/85">
                <li>Different models are good at different things, so I tested them and gave each one the job it did best.</li>
                <li>Generated code can&apos;t be assumed to work. Treating errors as feedback made the diagrams much more resilient.</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">{["OpenAI", "Claude", "LaTeX/TikZ", "RAG", "Python"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Label>Integrated into QiMeta — Actual Product</Label>
        <Prose className="mt-2">
          <p>After I built the prototype, the company integrated this functionality into the actual QiMeta product, where it&apos;s called Concept Canvas. Here&apos;s the same kind of output, before and after:</p>
        </Prose>
        <div className="mt-5"><Compare /></div>
        <p className="mt-10 text-lg font-semibold">Using it on the real QiMeta website</p>
        <div className="mt-4"><Walkthrough steps={productSteps} ariaLabel="Concept Canvas in the QiMeta product" frameLabel="QiMeta" /></div>
      </div>
    </div>
  );
}

/* ---------- PDF Chat ---------- */

const combined = (r: (typeof perf)[number]) => +(r.upload + r.summary).toFixed(1);
const afterRange = [Math.min(...perf.map(combined)), Math.max(...perf.map(combined))];
const beforeRange = [Math.min(...perf.map((r) => r.before)), Math.max(...perf.map((r) => r.before))];

function PdfChat() {
  const reduce = useReducedMotion();
  const [view, setView] = useState<"before" | "after">("after"); const [table, setTable] = useState(false);
  const max = 26;
  const bar = (w: number, d = 0) => (reduce ? { style: { width: `${w}%` } } : { initial: { width: 0 }, whileInView: { width: `${w}%` }, viewport: { once: true }, transition: { duration: 0.6, delay: d } });
  return (
    <div id="pdf-chat" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">PDF Chat</h3><Status kind="solo">Built independently</Status><Status kind="prototype">Prototype</Status></div>
      <Prose className="mt-4">
        <p>I also built a separate prototype from scratch: upload a PDF, get a quick summary, then ask questions about it. It uses Django, PostgreSQL, AWS S3, PyMuPDF and the OpenAI Assistants API v2 with File Search. It stayed an independent prototype and was never a generally available feature.</p>
        <p>The first version was slow. Every upload went through the Django server on its way to S3, and in a load test with ten users at once, getting a summary took around 17 to 25 seconds end to end. So I reworked that path.</p>
      </Prose>

      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">How a PDF moves through the system</p>
          <div className="flex rounded-md border border-line p-0.5 text-sm">{(["before", "after"] as const).map((v) => <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`rounded px-3 py-1 transition-colors ${view === v ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>{v === "before" ? "First version" : "After my changes"}</button>)}</div></div>
        <div className="mt-5 space-y-5">
          {view === "before" ? <Flow nodes={[{ t: "Browser", d: "uploads PDF" }, { t: "Django", d: "file passes through the server" }, { t: "Amazon S3", d: "stores file" }, { t: "Django", d: "fetches it for parsing" }, { t: "pdfplumber", d: "text extraction" }, { t: "LLM", d: "summary" }]} /> : <>
            <Flow label="1 · Upload" nodes={[{ t: "Browser", d: "requests a presigned POST" }, { t: "Django", d: "issues it" }, { t: "Amazon S3", d: "browser uploads directly" }, { t: "Django", d: "notified over HTTP" }, { t: "PostgreSQL + Assistant thread", d: "metadata saved, thread created" }]} />
            <div className="space-y-5">
              <Flow label="2 · Fast summary" nodes={[{ t: "Django", d: "retrieves the PDF from S3" }, { t: "PyMuPDF", d: "extracts the text" }, { t: "First 6,000 characters", d: "text is truncated" }, { t: "GPT-4o", d: "five-bullet summary" }, { t: "PostgreSQL", d: "summary + latency saved" }]} />
              <Flow label="3 · Questions" nodes={[{ t: "Assistants API v2", d: "one thread per document" }, { t: "File Search", d: "OpenAI-managed vector store" }, { t: "Answer", d: "grounded in the PDF" }]} />
            </div></>}
        </div>
        <p className={`mt-5 rounded-md p-3 text-sm leading-relaxed ${view === "before" ? "bg-amber-50 text-amber-900" : "bg-accent/5 text-ink/85"}`}>
          {view === "before"
            ? "The whole file traveled through Django before it reached S3, so the web server was doing the heavy lifting on every upload."
            : "The initial upload no longer passes through Django. The browser uploads the PDF directly to S3 using a presigned POST. Django then handles the upload notification and document metadata, and retrieves the PDF from S3 when the fast summary process runs. For text extraction I replaced pdfplumber with PyMuPDF, which was about 2–3x faster in my testing. For questions, I used OpenAI's managed File Search with a configured Assistant and vector store, rather than building my own chunking or embeddings."}
        </p>
      </div>

      <div id="pdf-chat-performance" className="mt-6 scroll-mt-20 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">Locust load test · 10 concurrent users · mean seconds</p>
          <button type="button" onClick={() => setTable(!table)} aria-pressed={table} className="rounded-md px-2 py-1 text-sm text-accent hover:bg-accent/10">{table ? "Show chart" : "Show table"}</button></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-wash p-4"><p className="text-xs text-mute">Before: end-to-end</p><p className="mt-1 text-3xl font-semibold tracking-tight text-ink/70">{beforeRange[0].toFixed(1)}–{beforeRange[1].toFixed(1)}s</p></div>
          <div className="rounded-lg bg-accent/5 p-4"><p className="text-xs text-mute">After: upload + summary</p><p className="mt-1 text-3xl font-semibold tracking-tight text-accent">{afterRange[0].toFixed(1)}–{afterRange[1].toFixed(1)}s</p></div>
        </div>
        {table ? (
          <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm tabular-nums"><caption className="sr-only">Locust load test results by PDF page count</caption>
            <thead className="text-xs text-mute"><tr>{["PDF pages", "Before (end-to-end)", "After: upload", "After: summary", "After: combined"].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead>
            <tbody>{perf.map((r) => <tr key={r.pages} className="border-t border-line"><td className="py-2">{r.pages}</td><td>{r.before.toFixed(1)}s</td><td>{r.upload.toFixed(1)}s</td><td>{r.summary.toFixed(1)}s</td><td className="font-medium">{combined(r).toFixed(1)}s</td></tr>)}</tbody></table></div>
        ) : (
          <div className="mt-5 space-y-4" role="img" aria-label="Bar chart comparing end-to-end latency before the changes with upload and summary times after, for 3 to 21 page PDFs">
            {perf.map((r) => (
              <div key={r.pages} className="grid grid-cols-[3.75rem_1fr] items-center gap-3 text-xs tabular-nums">
                <span className="text-mute">{r.pages} pages</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2"><motion.div {...bar((r.before / max) * 100)} className="h-3 rounded-sm bg-slate-300" /><span className="shrink-0">{r.before.toFixed(1)}s</span></div>
                  <div className="flex items-center gap-2"><motion.div {...bar((combined(r) / max) * 100, 0.1)} className="flex h-3 overflow-hidden rounded-sm"><span className="bg-teal" style={{ width: `${(r.upload / combined(r)) * 100}%` }} /><span className="flex-1 bg-accent" /></motion.div><span className="shrink-0">{r.upload.toFixed(1)} + {r.summary.toFixed(1)}s</span></div>
                </div>
              </div>))}
            <p className="flex flex-wrap gap-4 text-xs text-mute"><span><i className="mr-1 inline-block h-2 w-2 bg-slate-300" />Before: end-to-end</span><span><i className="mr-1 inline-block h-2 w-2 bg-teal" />After: upload</span><span><i className="mr-1 inline-block h-2 w-2 bg-accent" />After: summary</span></p>
          </div>)}
        <p className="mt-5 rounded-md bg-wash p-3 text-xs leading-relaxed text-mute">A caveat: the before numbers are end-to-end, while the after numbers are upload and summary measured separately. Because I didn&apos;t measure them the same way, I treat this as a rough comparison rather than an exact percentage improvement.</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{["Django", "PostgreSQL", "AWS S3 (presigned POST)", "OpenAI Assistants API v2", "File Search", "GPT-4o", "PyMuPDF", "Locust"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
    </div>
  );
}

function TeacherStudent() {
  return (
    <div id="teacher-student" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Teacher–student backend</h3><Status kind="prototype">Supporting prototype</Status></div>
      <p className="mt-2 max-w-3xl text-ink/85">Alongside the main work, I designed and implemented a backend prototype for a version of the platform used by schools, with organizations, teachers and students. It&apos;s built with Django and PostgreSQL.</p>
      <div className="mt-5 grid gap-6 rounded-xl border border-line bg-white p-5 lg:grid-cols-[1.4fr_1fr]">
        <div><p className="mb-2 text-xs font-medium text-mute">Data models</p>
          <div className="flex flex-wrap gap-1.5">{["Organization", "Teacher", "Student", "Class", "Enrollment", "Article", "ReadingSession", "Test", "TestScore"].map((x) => <span key={x} className="rounded-md border border-line bg-wash px-2.5 py-1 font-mono text-xs">{x}</span>)}</div></div>
        <div><p className="mb-2 text-xs font-medium text-mute">What I implemented</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink/85">
            <li>Role-based access for teachers and students</li>
            <li>Data scoped to each organization</li>
            <li>Class management and teacher/student dashboards</li>
            <li>Reading and assessment reports</li>
            <li>CSV gradebook import and export</li>
          </ul></div>
      </div>
    </div>
  );
}

const streams = [
  { href: "#concept-canvas", name: "Concept Canvas", kind: "integrated", status: "Integrated into QiMeta", d: "My main project: the pipeline that explains concepts with text, images or diagrams." },
  { href: "#pdf-chat", name: "PDF Chat", kind: "prototype", status: "Independent prototype", d: "Upload a PDF, get a quick summary, then ask questions about it." },
  { href: "#teacher-student", name: "Teacher–student backend", kind: "prototype", status: "Supporting prototype", d: "Organizations, classes, roles and reports for schools." },
] as const;

export default function QiMeta() {
  return (
    <Section id="qimeta" tone="wash" title="QiMeta: helping students see hard concepts" sub="Software Engineering Summer Associate · May–September 2025">
      <Prose>
        <p>QiMeta is an AI reading platform for students. When a student hits a hard term in an article, QiMeta explains it using the article&apos;s context. That feature, and the RAG behind it, already existed before I joined.</p>
        <p>I kept noticing that text isn&apos;t always enough. Try explaining photosynthesis or the Pythagorean theorem without a picture. So I built a pipeline that decides how a concept is best explained, and can answer with text, an image or a scientific diagram. The company later integrated it into the real product.</p>
        <p>My internship had three parts:</p>
      </Prose>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {streams.map((w) => (
          <li key={w.href}><a href={w.href} className="flex h-full flex-col rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-md">
            <span className="flex flex-wrap items-center gap-2"><span className="font-semibold">{w.name}</span><Status kind={w.kind}>{w.status}</Status></span>
            <span className="mt-1.5 text-sm leading-relaxed text-mute">{w.d}</span>
          </a></li>
        ))}
      </ul>
      <div className="mt-14 space-y-24"><ConceptCanvas /><PdfChat /><TeacherStudent /></div>
      <p className="mt-16 flex gap-2 rounded-lg border border-line bg-white p-4 text-sm text-mute"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />Certain implementation details have been generalized to respect company confidentiality. The prototypes and technical contributions described in this case study reflect my individual work during the internship.</p>
    </Section>
  );
}
