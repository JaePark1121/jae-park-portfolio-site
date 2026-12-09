"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, Tag, BrowserFrame, PhoneFrame, LaptopFrame } from "./ui";
import { product, nlShots, moms } from "@/lib/content";
import { useT } from "@/lib/i18n";

const items = [
  { id: "qimeta", name: "QiMeta", kind: { en: "AI internship · 2025", ko: "AI 인턴십 · 2025" },
    desc: { en: "One internship, three pieces of work: Concept Canvas (now in the product), a PDF Chat prototype, and a teacher–student backend prototype.",
      ko: "인턴십 동안 세 가지 작업을 했습니다. 실제 서비스에 통합된 Concept Canvas, 그리고 PDF Chat과 교사–학생 백엔드 프로토타입입니다." },
    tech: ["OpenAI", "Claude", "LaTeX/TikZ", "Django", "PostgreSQL", "AWS S3"] },
  { id: "notelearning", name: "NoteLearning", kind: { en: "Android app · 2023", ko: "Android 앱 · 2023" },
    desc: { en: "An app I built in high school to record, transcribe and summarize lectures, so I could listen instead of just writing.",
      ko: "고등학생 때 필기하느라 선생님 설명을 자주 놓쳐서 직접 만든 Android 앱입니다. 수업 중 음성을 실시간으로 텍스트로 옮기고, GPT-3.5 Turbo로 요약과 단어장을 만들어 줍니다." },
    tech: ["Java", "Android", "GPT-3.5 Turbo", "Firebase Authentication", "Firebase Realtime Database"] },
  { id: "moms", name: "MOMS Group", kind: { en: "Team website · 2024", ko: "팀 웹사이트 · 2024" },
    desc: { en: "A website for a support group, shaped by user testing. My teammate led the design and I built the front-end.",
      ko: "팀원들과 MOMS Group을 위한 웹사이트를 새로 만들었습니다. 디자인은 팀원이 주도했고, 저는 사용자 테스트 의견을 디자인 논의에 반영하며 프론트엔드 구현을 맡았습니다." },
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Figma"] },
] as const;

function Preview({ id }: { id: (typeof items)[number]["id"] }) {
  if (id === "qimeta") return (
    <BrowserFrame className="w-full">
      <Image src={product.diagram.src} alt={product.diagram.alt} width={product.diagram.w} height={product.diagram.h} sizes="(min-width:768px) 30vw, 90vw" className="h-auto w-full" />
    </BrowserFrame>
  );
  if (id === "notelearning") return (
    <div className="flex h-full items-end justify-center gap-3">
      <PhoneFrame className="w-[34%] max-w-[130px]"><Image src={nlShots.home.src} alt={nlShots.home.alt} width={360} height={880} sizes="130px" className="h-auto w-full" /></PhoneFrame>
      <PhoneFrame className="w-[34%] max-w-[130px] -mb-0"><Image src={nlShots.record.src} alt={nlShots.record.alt} width={360} height={880} sizes="130px" className="h-auto w-full" /></PhoneFrame>
    </div>
  );
  return <LaptopFrame className="w-full"><Image src={moms.finalHome.src} alt={moms.finalHome.alt} width={moms.finalHome.w} height={moms.finalHome.h} sizes="(min-width:768px) 30vw, 90vw" className="h-auto w-full" /></LaptopFrame>;
}

export default function Projects() {
  const { t, p: pick } = useT();
  return (
    <Section id="projects" title={t("Three projects", "프로젝트")} sub={t("Each one shows a different side of what I like building. Pick one to jump to its story.", "궁금한 프로젝트를 누르면 자세한 이야기를 볼 수 있습니다.")}>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md">
            <div className="flex h-60 items-center justify-center overflow-hidden bg-wash px-5 pt-5">
              <div className={`w-full ${p.id === "notelearning" ? "h-full overflow-hidden pt-1" : ""}`}><Preview id={p.id} /></div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-mute">{pick(p.kind)}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{pick(p.desc)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((x) => <Tag key={x}>{x}</Tag>)}</div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent">{t("Read the story", "자세히 보기")} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
