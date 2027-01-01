"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, FileDown, ArrowDown, ArrowUpRight } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME, NAME, PORTFOLIO_PDF } from "@/lib/content";
import { useT } from "@/lib/i18n";

const btn = "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
const things = [
  { href: "#qimeta", label: { en: "AI and backend", ko: "AI · 백엔드" }, title: { en: "QiMeta internship", ko: "QiMeta 인턴십" },
    d: { en: "I built a pipeline that explains hard concepts with text, images or scientific diagrams. QiMeta integrated it into the product as Concept Canvas. I also built two prototypes: PDF Chat and a teacher–student backend.",
      ko: "교육 자료를 읽다가 어려운 개념이 나오면, 텍스트나 AI가 만든 이미지, LaTeX 과학 다이어그램으로 설명해 주는 기능을 만들었습니다. 이 기능은 Concept Canvas라는 이름으로 실제 QiMeta 서비스에 통합됐습니다. 그 밖에 PDF Chat과 교사–학생용 백엔드 프로토타입도 개발했습니다." } },
  { href: "#notelearning", label: { en: "An app of my own", ko: "혼자 만든 앱" }, title: { en: "NoteLearning", ko: "NoteLearning" },
    d: { en: "In high school I built an Android app that transcribes a lecture as it happens and summarizes it with GPT-3.5 Turbo. I used it for my own classes.",
      ko: "고등학생 때 필기하느라 선생님 설명을 놓치는 일이 많았습니다. 수업 내용을 대신 기록해 주는 앱이 있으면 좋겠다는 생각에 직접 Android 앱을 만들었습니다. 수업 중 음성을 실시간으로 텍스트로 옮기고, GPT-3.5 Turbo로 노트를 요약하거나 단어장을 만들 수 있는 앱입니다." } },
  { href: "#moms", label: { en: "Front-end, with a team", ko: "팀 프로젝트 · 프론트엔드" }, title: { en: "MOMS Group", ko: "MOMS Group" },
    d: { en: "A website for a support group of mothers who lost children to gun violence. My teammate led the design; I worked on it with her and built the front-end.",
      ko: "MOMS Group을 위한 새 웹사이트의 프론트엔드를 팀원들과 처음부터 만들었습니다. 와이어프레임과 디자인은 디자인 전공 팀원이 주도했습니다. 저는 디자인 논의에 참여해 사용자 테스트 의견을 반영하는 데 힘을 보탰고, 실제 프론트엔드 구현을 주로 맡았습니다." } },
];

export default function Hero() {
  const reduce = useReducedMotion(); const { t, p, lang } = useT();
  const fade = (d = 0) => (reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });
  return (
    <section id="top" className="hero-grid relative border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-5 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20">
        <motion.div {...fade()}>
          <p className="text-sm font-medium text-accent">{t("Statistics & Machine Learning · Carnegie Mellon University", "카네기멜런대학교 통계·머신러닝 전공")}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{NAME}</h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink/90">
            <p>{t("Hi, I'm Jae. I've always enjoyed taking an idea and figuring out how to actually build it.", "안녕하세요, 박재영입니다. 새로운 아이디어가 떠오르면 직접 만들어 보면서 답을 찾아가는 과정을 좋아합니다.")}</p>
            {lang === "en" && <p>Sometimes that means getting AI models to explain things better, sometimes building an Android app from scratch, and sometimes working with a team to make a website easier to use. These are three projects I've worked on, and what I learned building them.</p>}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-ink text-white hover:bg-ink/90`}>{t("See my projects", "프로젝트 보기")} <ArrowDown size={15} /></a>
            <a href={RESUME} target="_blank" rel="noopener" className={`${btn} border border-line bg-white hover:border-accent`}><FileDown size={15} />{t("Resume", "이력서")}</a>
            <a href={PORTFOLIO_PDF} download className={`${btn} border border-line bg-white hover:border-accent`}><FileDown size={15} />{t("Download Portfolio (PDF)", "포트폴리오 PDF (영문)")}</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-mute">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Github size={15} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Linkedin size={15} />LinkedIn</a>
          </div>
        </motion.div>
        <motion.div {...fade(0.12)} className="self-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">{t("What I've built", "프로젝트")}</p>
          <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            {things.map((f, i) => (
              <li key={f.href}>
                <a href={f.href} className="group flex gap-4 p-4 transition-colors hover:bg-wash sm:p-5">
                  <span className="mt-0.5 font-mono text-sm font-semibold text-accent">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-mute">{p(f.label)}</span>
                    <span className="block font-semibold">{p(f.title)}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-mute">{p(f.d)}</span>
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
