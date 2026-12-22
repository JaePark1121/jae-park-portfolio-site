"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown, ShieldCheck, Type, ImageIcon, Shapes, Maximize2, ChevronDown, RotateCcw } from "lucide-react";
import { Section, Status, Tag, Flow, Label, Prose, BrowserFrame } from "./ui";
import Walkthrough from "./Walkthrough";
import Lightbox from "./Lightbox";
import { perf, proto, product, type Shot } from "@/lib/content";
import { useT, type L } from "@/lib/i18n";

const PROTO: L<string> = { en: "My Prototype — Before Integration", ko: "제가 만든 프로토타입 — 통합 전" };
const PRODUCT: L<string> = { en: "Integrated into QiMeta — Actual Product", ko: "QiMeta에 통합 — 실제 서비스" };

/* ---------- Concept Canvas: my prototype ---------- */

const inputSteps = [
  { shot: proto.start,
    title: { en: "Start with a concept or a paragraph", ko: "개념이나 문단으로 시작하기" },
    body: { en: "This is the prototype I built on my own. You type in a single concept or paste a whole paragraph, and choose the student's background.",
      ko: "제가 직접 만든 프로토타입입니다. 개념 하나를 입력하거나 문단 전체를 붙여 넣고, 설명을 읽을 학생의 배경을 고릅니다." } },
  { shot: proto.article,
    title: { en: "Paste in an article", ko: "글 붙여 넣기" },
    body: { en: "Here I pasted in a materials-science abstract, the kind of text where a student gets stuck on a few terms. The pipeline picks out those key terms and explains each one using the article's context.",
      ko: "재료공학 논문 초록을 붙여 넣은 화면입니다. 학생이 몇몇 용어에서 막히기 쉬운 글이죠. 파이프라인이 그런 핵심 용어를 골라, 글의 맥락에 맞춰 하나씩 설명합니다." } },
  { shot: proto.grade,
    title: { en: "Choose the grade level", ko: "학년 고르기" },
    body: { en: "You also choose a grade from 1 to 12. The grade goes into the OpenAI prompt, so the explanation is written for that level.",
      ko: "1학년부터 12학년까지 학년도 고를 수 있습니다. 선택한 학년이 OpenAI 프롬프트에 함께 들어가서, 그 학년 수준에 맞는 설명이 나옵니다." } },
];

const outputs = [
  { key: { en: "Text", ko: "텍스트" }, icon: Type, shot: proto.text,
    body: { en: "Sometimes words are enough. You can always override what the pipeline picked. Here I switched photosynthesis back to a plain text explanation (option C), and Undo brings the diagram back.",
      ko: "말로 충분한 개념도 있습니다. 파이프라인이 고른 방식은 언제든 바꿀 수 있어요. 이 화면은 광합성을 일반 텍스트 설명(C)으로 바꾼 모습이고, Undo를 누르면 다시 다이어그램으로 돌아갑니다." } },
  { key: { en: "Image", ko: "이미지" }, icon: ImageIcon, shot: proto.image,
    body: { en: "For the Grand Canyon, what it looks like is the whole point, so the pipeline chose an image (A) and explained why. The image is made with OpenAI's GPT-4o image generation.",
      ko: "그랜드캐니언은 생김새 자체가 핵심이라, 파이프라인이 이미지(A)를 고르고 그 이유도 함께 보여 줍니다. 이미지는 OpenAI의 GPT-4o 이미지 생성으로 만듭니다." } },
  { key: { en: "Diagram", ko: "다이어그램" }, icon: Shapes, shot: proto.diagram,
    body: { en: "For photosynthesis, the pipeline chose a diagram (B) because the inputs, outputs and the reaction matter. Claude writes the diagram as LaTeX/TikZ code, and that code is rendered into the picture. The box on the left lets you ask for changes and regenerate.",
      ko: "광합성은 무엇이 들어가고 무엇이 나오는지, 어떤 반응인지가 중요해서 다이어그램(B)이 선택됐습니다. Claude가 다이어그램을 LaTeX/TikZ 코드로 작성하고, 그 코드를 렌더링해 그림으로 만듭니다. 왼쪽 입력창에서 수정을 요청하고 다시 생성할 수도 있습니다." } },
];

function OutputSelector() {
  const { t, p } = useT();
  const [k, setK] = useState(2); const [lb, setLb] = useState(false);
  const reduce = useReducedMotion(); const o = outputs[k];
  return (
    <div className="rounded-2xl border border-line bg-wash/70 p-3 sm:p-5">
      <div role="tablist" aria-label={t("Output type", "결과 유형")} className="grid grid-cols-3 gap-2 sm:gap-3">
        {outputs.map((x, i) => {
          const Icon = x.icon; const on = i === k;
          return (
            <button key={x.key.en} type="button" role="tab" id={`out-${x.key.en}`} aria-selected={on} aria-controls="out-panel" onClick={() => setK(i)}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-3 text-sm font-semibold transition-colors sm:flex-row sm:gap-2 sm:py-4 sm:text-base ${on ? "border-accent bg-white text-accent shadow-sm" : "border-transparent bg-white/60 text-mute hover:bg-white hover:text-ink"}`}>
              <Icon size={20} aria-hidden />{p(x.key)}
            </button>
          );
        })}
      </div>
      <div id="out-panel" role="tabpanel" aria-labelledby={`out-${o.key.en}`} className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <BrowserFrame label={p(PROTO)}>
          <button type="button" onClick={() => setLb(true)} aria-label={`${t("Enlarge", "크게 보기")}: ${o.shot.alt}`} className="group relative block w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={k} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } })} className="relative aspect-[16/10] w-full">
                <Image src={o.shot.src} alt={o.shot.alt} fill sizes="(min-width:1024px) 720px, 100vw" className="object-contain object-top" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute right-2 top-2 rounded-md bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden><Maximize2 size={14} /></span>
          </button>
        </BrowserFrame>
        <div>
          <p className="text-lg font-semibold">{p(o.key)}</p>
          <p className="mt-2 leading-relaxed text-ink/85">{p(o.body)}</p>
        </div>
      </div>
      <Lightbox shots={[{ ...o.shot, caption: t(`${o.key.en} output in my prototype`, `프로토타입의 ${o.key.ko} 결과`) }]} index={lb ? 0 : null} onClose={() => setLb(false)} onIndex={() => {}} />
    </div>
  );
}

const productSteps = [
  { shot: product.dashboard,
    title: { en: "The QiMeta website", ko: "QiMeta 웹사이트" },
    body: { en: "This is the actual QiMeta product, where students and teachers work with articles. I didn't build this platform. It already existed when I joined.",
      ko: "학생과 교사가 글을 읽고 관리하는 실제 QiMeta 서비스입니다. 이 플랫폼은 제가 합류하기 전부터 있었고, 제가 만든 것이 아닙니다." } },
  { shot: product.canvas,
    title: { en: "Concept Canvas, inside QiMeta", ko: "QiMeta 안의 Concept Canvas" },
    body: { en: "The same idea as my prototype: describe what you want explained and pick a grade level. It looks different because it was restyled to match the rest of QiMeta.",
      ko: "흐름은 프로토타입과 같습니다. 설명받고 싶은 내용을 적고 학년을 고르면 됩니다. QiMeta의 다른 화면에 맞춰 스타일이 바뀌어서 모양은 조금 다릅니다." } },
  { shot: product.text,
    title: { en: "It decides text is enough", ko: "텍스트로 충분하다고 판단" },
    body: { en: "Asked to explain palinopsia, it gave a definition and said why words were enough here (option C).",
      ko: "palinopsia를 설명해 달라고 하자, 정의와 함께 이 경우엔 왜 텍스트로 충분한지(C)를 보여 줬습니다." } },
  { shot: product.generating,
    title: { en: "Switching to a diagram", ko: "다이어그램으로 바꾸기" },
    body: { en: "Clicking B (Diagram) starts diagram generation, with a progress bar while it runs.",
      ko: "B(Diagram)를 누르면 다이어그램 생성이 시작되고, 진행 상황이 막대로 표시됩니다." } },
  { shot: product.diagram,
    title: { en: "The finished diagram", ko: "완성된 다이어그램" },
    body: { en: "The generated diagram sits next to the definition, with the same box for asking for changes and regenerating.",
      ko: "생성된 다이어그램이 정의 옆에 나타나고, 수정을 요청해 다시 생성하는 입력창도 그대로 있습니다." } },
];

function Compare() {
  const { t, p } = useT();
  const [lb, setLb] = useState<number | null>(null);
  const pair: Shot[] = [{ ...proto.diagram, caption: p(PROTO) }, { ...product.diagram, caption: p(PRODUCT) }];
  const card = (s: Shot, i: number, label: React.ReactNode) => (
    <figure className="min-w-0 flex-1">
      <figcaption className="mb-2">{label}</figcaption>
      <BrowserFrame>
        <button type="button" onClick={() => setLb(i)} aria-label={`${t("Enlarge", "크게 보기")}: ${s.alt}`} className="relative block aspect-[16/10] w-full">
          <Image src={s.src} alt={s.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-contain object-top" />
        </button>
      </BrowserFrame>
    </figure>
  );
  return (
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {card(pair[0], 0, <Status kind="solo">{p(PROTO)}</Status>)}
      <ArrowRight className="hidden shrink-0 text-mute md:block" aria-hidden /><ArrowDown className="mx-auto shrink-0 text-mute md:hidden" aria-hidden />
      {card(pair[1], 1, <Status kind="integrated">{p(PRODUCT)}</Status>)}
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
const pipeline: { actor: Actor; who: L<string>; title: L<string>; body: L<string> }[] = [
  { actor: "openai", who: { en: "OpenAI", ko: "OpenAI" },
    title: { en: "Find the important terms", ko: "중요한 용어 찾기" },
    body: { en: "When an article comes in, it's stored and indexed for RAG (that part of QiMeta already existed), and OpenAI identifies the important terms in the article.",
      ko: "글이 들어오면 RAG를 위해 저장되고 인덱싱됩니다(이 부분은 QiMeta에 원래 있던 기능입니다). 이때 OpenAI가 글에서 중요한 용어를 찾아냅니다." } },
  { actor: "openai", who: { en: "OpenAI", ko: "OpenAI" },
    title: { en: "Explain them in context, at the right level", ko: "맥락과 학년에 맞게 설명하기" },
    body: { en: "Each explanation is grounded in the article, so a term is explained the way that text actually uses it. The selected grade level is included in the OpenAI prompt, so the explanation is tailored to that grade.",
      ko: "설명은 글의 내용을 근거로 만들어집니다. 그래서 용어를 그 글에서 실제로 쓰인 의미대로 설명할 수 있습니다. 선택한 학년도 OpenAI 프롬프트에 함께 들어가서, 설명이 그 학년 수준에 맞춰집니다." } },
  { actor: "pipeline", who: { en: "Pipeline", ko: "파이프라인" },
    title: { en: "Choose text, image or diagram", ko: "텍스트·이미지·다이어그램 중 고르기" },
    body: { en: "The pipeline decides which representation fits the concept best and shows a short reason. The student can always switch it. Images are made with OpenAI's GPT-4o image generation; diagrams take the path below.",
      ko: "파이프라인이 개념에 가장 잘 맞는 표현 방식을 고르고, 그렇게 고른 이유를 짧게 보여 줍니다. 학생은 언제든 다른 방식으로 바꿀 수 있습니다. 이미지는 OpenAI의 GPT-4o 이미지 생성으로 만들고, 다이어그램은 아래 단계를 거칩니다." } },
  { actor: "openai", who: { en: "OpenAI", ko: "OpenAI" },
    title: { en: "Prepare instructions for the diagram", ko: "다이어그램 지시문 준비하기" },
    body: { en: "If a diagram is the right choice, OpenAI turns the concept and its context into instructions for Claude.",
      ko: "다이어그램이 맞다고 판단되면, OpenAI가 개념과 맥락을 정리해 Claude에게 넘길 지시문을 만듭니다." } },
  { actor: "claude", who: { en: "Claude", ko: "Claude" },
    title: { en: "Write the diagram as LaTeX/TikZ", ko: "LaTeX/TikZ로 다이어그램 작성하기" },
    body: { en: "I picked Claude for this step through my own testing: it wrote the most dependable diagram code.",
      ko: "직접 테스트해 보니 다이어그램 코드는 Claude가 가장 안정적으로 작성해서, 이 단계를 Claude에게 맡겼습니다." } },
  { actor: "render", who: { en: "LaTeX renderer", ko: "LaTeX 렌더러" },
    title: { en: "Render it", ko: "렌더링하기" },
    body: { en: "The code is passed to a LaTeX rendering library, which turns it into the image the student sees.",
      ko: "작성된 코드는 LaTeX 렌더링 라이브러리로 넘어가, 학생이 보는 이미지가 됩니다." } },
  { actor: "openai", who: { en: "OpenAI → Claude", ko: "OpenAI → Claude" },
    title: { en: "If rendering fails, fix it and render again", ko: "렌더링이 실패하면 고쳐서 다시 렌더링하기" },
    body: { en: "I didn't assume generated code would work. When rendering fails, the error goes back through OpenAI, which interprets it and explains the problem to Claude. Claude revises the code, and it's rendered again.",
      ko: "생성된 코드가 항상 돌아갈 거라고 가정하지 않았습니다. 렌더링이 실패하면 오류 정보가 OpenAI로 가고, OpenAI가 오류를 해석해 무엇이 문제인지 Claude에게 전달합니다. Claude가 코드를 고치면 다시 렌더링합니다." } },
];

function Pipeline() {
  const { t, p } = useT();
  const [open, setOpen] = useState(6);
  return (
    <ol className="space-y-2" aria-label={t("Concept Canvas pipeline", "Concept Canvas 파이프라인")}>
      {pipeline.map((s, i) => {
        const on = open === i; const loop = i === pipeline.length - 1;
        return (
          <li key={i}>
            <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on}
              className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${on ? "border-line bg-white shadow-sm" : "border-transparent hover:bg-white/70"} ${loop ? "ring-1 ring-orange-200" : ""}`}>
              <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${on ? "bg-accent text-white" : "bg-line text-mute"}`}>{loop ? <RotateCcw size={13} aria-hidden /> : i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-medium">{p(s.title)}</span>
                  <Tag className={actorStyle[s.actor]}>{p(s.who)}</Tag>
                </span>
                {on && <span className="mt-1.5 block text-sm leading-relaxed text-ink/80">{p(s.body)}</span>}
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
  const { t } = useT();
  const node = (n: string, d: string, c: string) => <div className={`mx-auto w-full max-w-[16rem] rounded-md border px-3 py-2 text-center text-sm ${c}`}><div className="font-medium">{n}</div><div className="text-xs opacity-80">{d}</div></div>;
  const down = <ArrowDown size={16} className="mx-auto my-1.5 text-mute" aria-hidden />;
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <p className="text-sm font-semibold">{t("The self-healing loop I designed", "제가 설계한 self-healing 루프")}</p>
      <div className="mt-4">
        {node("Claude", t("generates LaTeX/TikZ code", "LaTeX/TikZ 코드 생성"), actorStyle.claude)}
        {down}
        {node(t("LaTeX rendering library", "LaTeX 렌더링 라이브러리"), t("attempts to render the diagram", "다이어그램 렌더링 시도"), actorStyle.render)}
        {down}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">{t("Success", "성공")}</span>
            <p className="mt-2 text-sm font-medium">{t("Diagram delivered", "다이어그램 전달")}</p>
          </div>
          <div className="rounded-lg border border-orange-200 bg-orange-50/60 p-3 text-center">
            <span className="inline-block rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">{t("Error", "오류")}</span>
            <p className="mt-2 text-sm font-medium">{t("OpenAI interprets the error", "OpenAI가 오류 해석")}</p>
            <ArrowDown size={14} className="mx-auto my-1 text-mute" aria-hidden />
            <p className="text-sm font-medium">{t("Claude revises the code", "Claude가 코드 수정")}</p>
            <p className="mt-2 flex items-center justify-center gap-1 text-xs text-orange-800"><RotateCcw size={12} className="shrink-0" aria-hidden />{t("back to rendering", "다시 렌더링으로")}</p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-mute">{t("After a revision, the error path returns to the rendering step.", "코드를 고친 뒤에는 다시 렌더링 단계로 돌아갑니다.")}</p>
    </div>
  );
}

function ConceptCanvas() {
  const { t, p } = useT();
  return (
    <div id="concept-canvas" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Concept Canvas</h3><Status kind="solo">{t("Built independently", "직접 개발")}</Status><Status kind="integrated">{t("Integrated into QiMeta", "QiMeta에 통합")}</Status></div>
      <p className="mt-3 text-lg font-medium">{t("Building an AI pipeline that knows when and how to explain", "언제, 어떻게 설명할지 스스로 고르는 AI 파이프라인")}</p>
      <p className="mt-1 max-w-3xl text-mute">{t("Using different models for what they do best, with a feedback loop to make generated diagrams more reliable.", "모델마다 잘하는 일을 맡기고, 피드백 루프를 더해 생성된 다이어그램을 더 믿을 수 있게 만들었습니다.")}</p>

      <div className="mt-10">
        <Label>{p(PROTO)}</Label>
        <p className="mt-2 max-w-3xl text-ink/85">{t("Click through the steps. These are screenshots of the prototype I built myself, before it went into the product.", "단계를 하나씩 눌러 보세요. 서비스에 들어가기 전, 제가 직접 만든 프로토타입의 실제 화면입니다.")}</p>
        <div className="mt-5"><Walkthrough steps={inputSteps.map((s) => ({ shot: s.shot, title: p(s.title), body: p(s.body) }))} ariaLabel={t("Prototype input steps", "프로토타입 입력 단계")} frameLabel={p(PROTO)} /></div>
        <p className="mt-8 text-lg font-semibold">{t("Then it picks how to explain each term", "그다음, 용어마다 설명 방식을 고릅니다")}</p>
        <p className="mt-1 max-w-3xl text-ink/85">{t("This is the part I cared about most. Each concept can come back as text, an image or a scientific diagram. Try all three:", "제가 가장 공들인 부분입니다. 개념에 따라 텍스트, 이미지, 과학 다이어그램 중 하나로 설명이 나옵니다. 세 가지를 모두 눌러 보세요.")}</p>
        <div className="mt-4"><OutputSelector /></div>
      </div>

      <div className="mt-12">
        <p className="text-lg font-semibold">{t("How the pipeline works", "파이프라인은 이렇게 동작합니다")}</p>
        <p className="mt-1 max-w-3xl text-ink/85">{t("Each model does the part it's good at, and nothing assumes the generated code will work. Open a step for the details.", "모델마다 잘하는 부분을 맡고, 생성된 코드가 당연히 동작할 거라고 가정하지 않습니다. 단계를 누르면 자세한 설명이 열립니다.")}</p>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Pipeline />
          <div className="space-y-4">
            <HealingLoop />
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-sm font-semibold">{t("What I learned from building it", "만들면서 배운 것")}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/85">
                <li>{t("Different models are good at different things, so I tested them and gave each one the job it did best.", "모델마다 잘하는 일이 다릅니다. 그래서 직접 테스트해 보고 각자 가장 잘하는 일을 맡겼습니다.")}</li>
                <li>{t("Generated code can't be assumed to work. Treating errors as feedback made the diagrams much more resilient.", "생성된 코드가 항상 동작한다고 볼 수는 없습니다. 오류를 피드백으로 활용하니 다이어그램 생성이 훨씬 안정적이 됐습니다.")}</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">{["OpenAI", "GPT-4o image generation", "Claude", "LaTeX/TikZ", "RAG", "Python"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Label>{p(PRODUCT)}</Label>
        <Prose className="mt-2">
          <p>{t("After I built the prototype, the company integrated this functionality into the actual QiMeta product, where it's called Concept Canvas. Here's the same kind of output, before and after:", "프로토타입을 만든 뒤, 회사에서 이 기능을 실제 QiMeta 서비스에 통합했고 Concept Canvas라는 이름이 붙었습니다. 같은 종류의 결과를 통합 전과 후로 비교해 보면 이렇습니다.")}</p>
        </Prose>
        <div className="mt-5"><Compare /></div>
        <p className="mt-10 text-lg font-semibold">{t("Using it on the real QiMeta website", "실제 QiMeta 웹사이트에서 써 보기")}</p>
        <div className="mt-4"><Walkthrough steps={productSteps.map((s) => ({ shot: s.shot, title: p(s.title), body: p(s.body) }))} ariaLabel={t("Concept Canvas in the QiMeta product", "QiMeta 서비스 안의 Concept Canvas")} frameLabel="QiMeta" /></div>
      </div>
    </div>
  );
}

/* ---------- PDF Chat ---------- */

const combined = (r: (typeof perf)[number]) => +(r.upload + r.summary).toFixed(1);
const afterRange = [Math.min(...perf.map(combined)), Math.max(...perf.map(combined))];
const beforeRange = [Math.min(...perf.map((r) => r.before)), Math.max(...perf.map((r) => r.before))];

function PdfChat() {
  const { t } = useT();
  const reduce = useReducedMotion();
  const [view, setView] = useState<"before" | "after">("after"); const [table, setTable] = useState(false);
  const max = 26;
  const bar = (w: number, d = 0) => (reduce ? { style: { width: `${w}%` } } : { initial: { width: 0 }, whileInView: { width: `${w}%` }, viewport: { once: true }, transition: { duration: 0.6, delay: d } });
  return (
    <div id="pdf-chat" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">PDF Chat</h3><Status kind="solo">{t("Built independently", "직접 개발")}</Status><Status kind="prototype">{t("Prototype", "프로토타입")}</Status></div>
      <Prose className="mt-4">
        <p>{t("I also built a separate prototype from scratch: upload a PDF, get a quick summary, then ask questions about it. It uses Django, PostgreSQL, AWS S3, PyMuPDF and the OpenAI Assistants API v2 with File Search. It stayed an independent prototype and was never a generally available feature.",
          "이와 별개로 PDF Chat 프로토타입도 처음부터 만들었습니다. PDF를 올리면 빠르게 요약해 주고, 그 문서에 대해 질문할 수 있습니다. Django, PostgreSQL, AWS S3, PyMuPDF, 그리고 File Search를 쓰는 OpenAI Assistants API v2로 만들었습니다. 독립된 프로토타입으로 남았고, 정식 기능으로 출시되지는 않았습니다.")}</p>
        <p>{t("The first version was slow. Every upload went through the Django server on its way to S3, and in a load test with ten users at once, getting a summary took around 17 to 25 seconds end to end. So I reworked that path.",
          "첫 버전은 느렸습니다. 업로드할 때마다 파일이 Django 서버를 거쳐 S3로 갔고, 10명이 동시에 쓰는 부하 테스트에서는 요약을 받기까지 처음부터 끝까지 17~25초 정도 걸렸습니다. 그래서 이 경로를 다시 설계했습니다.")}</p>
      </Prose>

      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">{t("How a PDF moves through the system", "PDF가 시스템을 지나가는 과정")}</p>
          <div className="flex rounded-md border border-line p-0.5 text-sm">{(["before", "after"] as const).map((v) => <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`rounded px-3 py-1 transition-colors ${view === v ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>{v === "before" ? t("First version", "첫 버전") : t("After my changes", "개선 후")}</button>)}</div></div>
        <div className="mt-5 space-y-5">
          {view === "before" ? <Flow nodes={[{ t: t("Browser", "브라우저"), d: t("uploads PDF", "PDF 업로드") }, { t: "Django", d: t("file passes through the server", "파일이 서버를 거쳐 감") }, { t: "Amazon S3", d: t("stores file", "파일 저장") }, { t: "Django", d: t("fetches it for parsing", "파싱을 위해 다시 가져옴") }, { t: "pdfplumber", d: t("text extraction", "텍스트 추출") }, { t: "LLM", d: t("summary", "요약") }]} /> : <>
            <Flow label={t("1 · Upload", "1 · 업로드")} nodes={[{ t: t("Browser", "브라우저"), d: t("requests a presigned POST", "presigned POST 요청") }, { t: "Django", d: t("issues it", "발급") }, { t: "Amazon S3", d: t("browser uploads directly", "브라우저가 직접 업로드") }, { t: "Django", d: t("notified over HTTP", "HTTP로 완료 알림 받음") }, { t: "PostgreSQL + Assistant thread", d: t("metadata saved, thread created", "메타데이터 저장, thread 생성") }]} />
            <div className="space-y-5">
              <Flow label={t("2 · Fast summary", "2 · 빠른 요약")} nodes={[{ t: "Django", d: t("retrieves the PDF from S3", "S3에서 PDF 가져옴") }, { t: "PyMuPDF", d: t("extracts the text", "텍스트 추출") }, { t: t("First 6,000 characters", "앞 6,000자"), d: t("text is truncated", "길이를 잘라 사용") }, { t: "GPT-4o", d: t("five-bullet summary", "5개 항목으로 요약") }, { t: "PostgreSQL", d: t("summary + latency saved", "요약과 지연 시간 저장") }]} />
              <Flow label={t("3 · Questions", "3 · 질문")} nodes={[{ t: "Assistants API v2", d: t("one thread per document", "문서마다 thread 하나") }, { t: "File Search", d: t("OpenAI-managed vector store", "OpenAI가 관리하는 vector store") }, { t: t("Answer", "답변"), d: t("grounded in the PDF", "PDF 내용에 근거") }]} />
            </div></>}
        </div>
        <p className={`mt-5 rounded-md p-3 text-sm leading-relaxed ${view === "before" ? "bg-amber-50 text-amber-900" : "bg-accent/5 text-ink/85"}`}>
          {view === "before"
            ? t("The whole file traveled through Django before it reached S3, so the web server was doing the heavy lifting on every upload.", "파일 전체가 Django를 거쳐 S3로 갔기 때문에, 업로드할 때마다 웹 서버가 무거운 일을 떠안고 있었습니다.")
            : t("The initial upload no longer passes through Django. The browser uploads the PDF directly to S3 using a presigned POST. Django then handles the upload notification and document metadata, and retrieves the PDF from S3 when the fast summary process runs. For text extraction I replaced pdfplumber with PyMuPDF, which was about 2–3x faster in my testing. For questions, I used OpenAI's managed File Search with a configured Assistant and vector store, rather than building my own chunking or embeddings.",
              "이제 처음 업로드할 때는 파일이 Django를 거치지 않습니다. 브라우저가 presigned POST로 PDF를 S3에 바로 올리고, Django는 업로드 완료 알림과 문서 메타데이터를 처리합니다. 빠른 요약을 만들 때는 Django가 S3에서 PDF를 가져옵니다. 텍스트 추출은 pdfplumber 대신 PyMuPDF로 바꿨는데, 제 테스트에서는 2~3배 정도 빨랐습니다. 질문 답변은 chunking이나 embedding을 직접 만들지 않고, Assistant와 vector store를 설정해 OpenAI가 관리하는 File Search를 사용했습니다.")}
        </p>
      </div>

      <div id="pdf-chat-performance" className="mt-6 scroll-mt-20 rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">{t("Locust load test · 10 concurrent users · mean seconds", "Locust 부하 테스트 · 동시 사용자 10명 · 평균(초)")}</p>
          <button type="button" onClick={() => setTable(!table)} aria-pressed={table} className="rounded-md px-2 py-1 text-sm text-accent hover:bg-accent/10">{table ? t("Show chart", "차트로 보기") : t("Show table", "표로 보기")}</button></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-wash p-4"><p className="text-xs text-mute">{t("Before: end-to-end", "개선 전: 전체 소요 시간")}</p><p className="mt-1 text-3xl font-semibold tracking-tight text-ink/70">{beforeRange[0].toFixed(1)}–{beforeRange[1].toFixed(1)}s</p></div>
          <div className="rounded-lg bg-accent/5 p-4"><p className="text-xs text-mute">{t("After: upload + summary", "개선 후: 업로드 + 요약")}</p><p className="mt-1 text-3xl font-semibold tracking-tight text-accent">{afterRange[0].toFixed(1)}–{afterRange[1].toFixed(1)}s</p></div>
        </div>
        {table ? (
          <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm tabular-nums"><caption className="sr-only">{t("Locust load test results by PDF page count", "PDF 페이지 수별 Locust 부하 테스트 결과")}</caption>
            <thead className="text-xs text-mute"><tr>{[t("PDF pages", "PDF 페이지 수"), t("Before (end-to-end)", "개선 전 (전체)"), t("After: upload", "개선 후: 업로드"), t("After: summary", "개선 후: 요약"), t("After: combined", "개선 후: 합계")].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead>
            <tbody>{perf.map((r) => <tr key={r.pages} className="border-t border-line"><td className="py-2">{r.pages}</td><td>{r.before.toFixed(1)}s</td><td>{r.upload.toFixed(1)}s</td><td>{r.summary.toFixed(1)}s</td><td className="font-medium">{combined(r).toFixed(1)}s</td></tr>)}</tbody></table></div>
        ) : (
          <div className="mt-5 space-y-4" role="img" aria-label={t("Bar chart comparing end-to-end latency before the changes with upload and summary times after, for 3 to 21 page PDFs", "3~21쪽 PDF에서 개선 전 전체 소요 시간과 개선 후 업로드·요약 시간을 비교한 막대 차트")}>
            {perf.map((r) => (
              <div key={r.pages} className="grid grid-cols-[3.75rem_1fr] items-center gap-3 text-xs tabular-nums">
                <span className="text-mute">{t(`${r.pages} pages`, `${r.pages}쪽`)}</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2"><motion.div {...bar((r.before / max) * 100)} className="h-3 rounded-sm bg-slate-300" /><span className="shrink-0">{r.before.toFixed(1)}s</span></div>
                  <div className="flex items-center gap-2"><motion.div {...bar((combined(r) / max) * 100, 0.1)} className="flex h-3 overflow-hidden rounded-sm"><span className="bg-teal" style={{ width: `${(r.upload / combined(r)) * 100}%` }} /><span className="flex-1 bg-accent" /></motion.div><span className="shrink-0">{r.upload.toFixed(1)} + {r.summary.toFixed(1)}s</span></div>
                </div>
              </div>))}
            <p className="flex flex-wrap gap-4 text-xs text-mute"><span><i className="mr-1 inline-block h-2 w-2 bg-slate-300" />{t("Before: end-to-end", "개선 전: 전체")}</span><span><i className="mr-1 inline-block h-2 w-2 bg-teal" />{t("After: upload", "개선 후: 업로드")}</span><span><i className="mr-1 inline-block h-2 w-2 bg-accent" />{t("After: summary", "개선 후: 요약")}</span></p>
          </div>)}
        <p className="mt-5 rounded-md bg-wash p-3 text-xs leading-relaxed text-mute">{t("A caveat: the before numbers are end-to-end, while the after numbers are upload and summary measured separately. Because I didn't measure them the same way, I treat this as a rough comparison rather than an exact percentage improvement.",
          "참고로, 개선 전 수치는 처음부터 끝까지 잰 시간이고 개선 후 수치는 업로드와 요약을 따로 잰 시간입니다. 측정 방식이 같지 않아서 정확한 개선율이 아니라 대략적인 비교로 보고 있습니다.")}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{["Django", "PostgreSQL", "AWS S3 (presigned POST)", "OpenAI Assistants API v2", "File Search", "GPT-4o", "PyMuPDF", "Locust"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
    </div>
  );
}

function TeacherStudent() {
  const { t } = useT();
  return (
    <div id="teacher-student" className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{t("Teacher–student backend", "교사–학생 백엔드")}</h3><Status kind="prototype">{t("Supporting prototype", "보조 프로토타입")}</Status></div>
      <p className="mt-2 max-w-3xl text-ink/85">{t("Alongside the main work, I designed and implemented a backend prototype for a version of the platform used by schools, with organizations, teachers and students. It's built with Django and PostgreSQL.",
        "주요 작업과 함께, 학교에서 쓰는 버전을 위한 백엔드 프로토타입도 설계하고 구현했습니다. 기관, 교사, 학생으로 이루어진 구조이고 Django와 PostgreSQL로 만들었습니다.")}</p>
      <div className="mt-5 grid gap-6 rounded-xl border border-line bg-white p-5 lg:grid-cols-[1.4fr_1fr]">
        <div><p className="mb-2 text-xs font-medium text-mute">{t("Data models", "데이터 모델")}</p>
          <div className="flex flex-wrap gap-1.5">{["Organization", "Teacher", "Student", "Class", "Enrollment", "Article", "ReadingSession", "Test", "TestScore"].map((x) => <span key={x} className="rounded-md border border-line bg-wash px-2.5 py-1 font-mono text-xs">{x}</span>)}</div></div>
        <div><p className="mb-2 text-xs font-medium text-mute">{t("What I implemented", "구현한 것")}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink/85">
            <li>{t("Role-based access for teachers and students", "교사·학생 역할별 접근 권한")}</li>
            <li>{t("Data scoped to each organization", "기관별로 분리된 데이터")}</li>
            <li>{t("Class management and teacher/student dashboards", "반 관리와 교사·학생 대시보드")}</li>
            <li>{t("Reading and assessment reports", "읽기·평가 리포트")}</li>
            <li>{t("CSV gradebook import and export", "CSV 성적부 가져오기·내보내기")}</li>
          </ul></div>
      </div>
    </div>
  );
}

const streams = [
  { href: "#concept-canvas", name: { en: "Concept Canvas", ko: "Concept Canvas" }, kind: "integrated",
    status: { en: "Integrated into QiMeta", ko: "QiMeta에 통합" },
    d: { en: "My main project: the pipeline that explains concepts with text, images or diagrams.", ko: "인턴십의 중심 프로젝트. 개념을 텍스트, 이미지, 다이어그램으로 설명하는 파이프라인." } },
  { href: "#pdf-chat", name: { en: "PDF Chat", ko: "PDF Chat" }, kind: "prototype",
    status: { en: "Independent prototype", ko: "독립 프로토타입" },
    d: { en: "Upload a PDF, get a quick summary, then ask questions about it.", ko: "PDF를 올리면 빠르게 요약해 주고, 내용에 대해 질문할 수 있는 프로토타입." } },
  { href: "#teacher-student", name: { en: "Teacher–student backend", ko: "교사–학생 백엔드" }, kind: "prototype",
    status: { en: "Supporting prototype", ko: "보조 프로토타입" },
    d: { en: "Organizations, classes, roles and reports for schools.", ko: "학교를 위한 기관·반·역할·리포트 관리 백엔드." } },
] as const;

export default function QiMeta() {
  const { t, p } = useT();
  return (
    <Section id="qimeta" tone="wash" title={t("QiMeta: helping students see hard concepts", "QiMeta: 어려운 개념을 눈으로 이해하도록")} sub={t("Software Engineering Summer Associate · May–September 2025", "Software Engineering Summer Associate · 2025년 5월–9월")}>
      <Prose>
        <p>{t("QiMeta is an AI reading platform for students. When a student hits a hard term in an article, QiMeta explains it using the article's context. That feature, and the RAG behind it, already existed before I joined.",
          "QiMeta는 학생들을 위한 AI 읽기 플랫폼입니다. 글을 읽다가 어려운 용어가 나오면, 그 글의 맥락을 바탕으로 용어를 설명해 줍니다. 여기까지가 제가 처음 Qimeta에 입사했을때 구현이 되어있었던 주축 기술이었습니다.")}</p>
        <p>{t("I kept noticing that text isn't always enough. Try explaining photosynthesis or the Pythagorean theorem without a picture. So I built a pipeline that decides how a concept is best explained, and can answer with text, an image or a scientific diagram. The company later integrated it into the real product.",
          "그런데 글로 된 설명만으로는 부족할 때가 많다는 생각이 계속 들었습니다. 광합성이나 피타고라스 정리를 그림 없이 설명한다고 생각해 보면 바로 와닿습니다. 그래서 개념마다 어떤 방식이 가장 잘 맞는지 판단하고, 텍스트·이미지·과학 다이어그램으로 설명하는 파이프라인을 만들었습니다. 이후 Qimeta에서 제가 구현한 이 기능을 기존 서비스에 통합하였습니다.")}</p>
        <p>{t("My internship had three parts:", "인턴십 동안 한 일은 크게 세 가지입니다.")}</p>
      </Prose>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {streams.map((w) => (
          <li key={w.href}><a href={w.href} className="flex h-full flex-col rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-md">
            <span className="flex flex-wrap items-center gap-2"><span className="font-semibold">{p(w.name)}</span><Status kind={w.kind}>{p(w.status)}</Status></span>
            <span className="mt-1.5 text-sm leading-relaxed text-mute">{p(w.d)}</span>
          </a></li>
        ))}
      </ul>
      <div className="mt-14 space-y-24"><ConceptCanvas /><PdfChat /><TeacherStudent /></div>
      <p className="mt-16 flex gap-2 rounded-lg border border-line bg-white p-4 text-sm text-mute"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />{t("Certain implementation details have been generalized to respect company confidentiality. The prototypes and technical contributions described in this case study reflect my individual work during the internship.",
        "회사 기밀을 지키기 위해 일부 구현 세부 사항은 일반화해서 설명했습니다. 이 케이스 스터디에서 소개한 프로토타입과 기술적 기여는 모두 인턴십 기간에 제가 직접 한 작업입니다.")}</p>
    </Section>
  );
}
