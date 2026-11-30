"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, Tag, BrowserFrame, PhoneFrame, LaptopFrame } from "./ui";
import { product, nlShots, moms } from "@/lib/content";

const items = [
  { id: "qimeta", name: "QiMeta", kind: "AI internship · 2025", desc: "One internship, three pieces of work: Concept Canvas (now in the product), a PDF Chat prototype, and a teacher–student backend prototype.", tech: ["OpenAI", "Claude", "LaTeX/TikZ", "Django", "PostgreSQL", "AWS S3"] },
  { id: "notelearning", name: "NoteLearning", kind: "Android app · 2023", desc: "An app I built in high school to record, transcribe and summarize lectures, so I could listen instead of just writing.", tech: ["Java", "Android", "GPT-3.5 Turbo", "Firebase Authentication", "Firebase Realtime Database"] },
  { id: "moms", name: "MOMS Group", kind: "Team website · 2024", desc: "A website for a support group, shaped by user testing. My teammate led the design and I built the front-end.", tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Figma"] },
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
  return (
    <Section id="projects" title="Three projects" sub="Each one shows a different side of what I like building. Pick one to jump to its story.">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md">
            <div className="flex h-60 items-center justify-center overflow-hidden bg-wash px-5 pt-5">
              <div className={`w-full ${p.id === "notelearning" ? "h-full overflow-hidden pt-1" : ""}`}><Preview id={p.id} /></div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-mute">{p.kind}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((x) => <Tag key={x}>{x}</Tag>)}</div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent">Read the story <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
