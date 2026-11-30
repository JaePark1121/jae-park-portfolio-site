"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, FileDown, ArrowDown, ArrowUpRight } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME, NAME } from "@/lib/content";
import { useT } from "@/lib/i18n";

const btn = "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
const things = [
  { href: "#qimeta", label: { en: "AI and backend", ko: "AI · 백엔드" }, title: { en: "QiMeta internship", ko: "QiMeta 인턴십" },
    d: { en: "I built a pipeline that explains hard concepts with text, images or scientific diagrams. QiMeta integrated it into the product as Concept Canvas. I also built two prototypes: PDF Chat and a teacher–student backend.",
      ko: "어려운 개념을 텍스트, 이미지, 과학 다이어그램 중 알맞은 방식으로 설명하는 파이프라인을 만들었고, QiMeta가 이를 Concept Canvas라는 이름으로 실제 서비스에 통합했습니다. PDF Chat과 교사–학생 백엔드, 두 가지 프로토타입도 만들었습니다." } },
  { href: "#notelearning", label: { en: "An app of my own", ko: "혼자 만든 앱" }, title: { en: "NoteLearning", ko: "NoteLearning" },
    d: { en: "In high school I built an Android app that transcribes a lecture as it happens and summarizes it with GPT-3.5 Turbo. I used it for my own classes.",
      ko: "고등학생 때 수업 내용을 실시간으로 받아 적고 GPT-3.5 Turbo로 요약해 주는 Android 앱을 만들어, 제 수업에서 직접 썼습니다." } },
  { href: "#moms", label: { en: "Front-end, with a team", ko: "팀 프로젝트 · 프론트엔드" }, title: { en: "MOMS Group", ko: "MOMS Group" },
    d: { en: "A website for a support group of mothers who lost children to gun violence. My teammate led the design; I worked on it with her and built the front-end.",
      ko: "총기 폭력으로 자녀를 잃은 어머니들의 모임을 위한 웹사이트입니다. 디자인은 팀원이 주도했고, 저는 함께 디자인을 다듬으며 프론트엔드 구현을 맡았습니다." } },
];

export default function Hero() {
  const reduce = useReducedMotion(); const { t, p } = useT();
  const fade = (d = 0) => (reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });
  return (
    <section id="top" className="hero-grid relative border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-5 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20">
        <motion.div {...fade()}>
          <p className="text-sm font-medium text-accent">{t("Statistics & Machine Learning · Carnegie Mellon University", "카네기멜런대학교 통계·머신러닝 전공")}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{NAME}</h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink/90">
            <p>{t("Hi, I'm Jae. I've always enjoyed taking an idea and figuring out how to actually build it.", "안녕하세요, Jae입니다. 떠오른 아이디어를 실제로 어떻게 만들 수 있을지 고민하고, 직접 만들어 보는 일을 좋아합니다.")}</p>
            <p>{t("Sometimes that means getting AI models to explain things better, sometimes building an Android app from scratch, and sometimes working with a team to make a website easier to use. These are three projects I've worked on, and what I learned building them.", "AI 모델이 더 잘 설명하도록 파이프라인을 설계하기도 했고, Android 앱을 처음부터 만들어 보기도 했고, 팀원들과 함께 더 쓰기 쉬운 웹사이트를 고민하기도 했습니다. 아래는 그렇게 진행한 세 가지 프로젝트와, 만들면서 배운 것들입니다.")}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-ink text-white hover:bg-ink/90`}>{t("See my projects", "프로젝트 보기")} <ArrowDown size={15} /></a>
            <a href={RESUME} target="_blank" rel="noopener" className={`${btn} border border-line bg-white hover:border-accent`}><FileDown size={15} />{t("Resume", "이력서")}</a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-mute">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Github size={15} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Linkedin size={15} />LinkedIn</a>
          </div>
        </motion.div>
        <motion.div {...fade(0.12)} className="self-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">{t("What I've built", "만들어 본 것들")}</p>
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
