"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, Tag } from "./ui";
import { copy, shots } from "@/lib/content";
import { useT } from "./Lang";

const shotFor = { qimeta: shots.qimeta[0], notelearning: shots.nl[0], moms: shots.moms[0] } as const;

export default function Projects() {
  const { t, lang } = useT(); const c = copy.projects;
  return (
    <Section id="projects" title={t(c.title)} sub={t(c.sub)}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.items.map((p) => {
          const s = shotFor[p.id]; const big = "big" in p && p.big;
          return (
            <a key={p.id} href={`#${p.id}`} className={`group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md ${big ? "md:col-span-2 md:flex-row" : ""}`}>
              <div className={`flex items-center justify-center bg-wash p-4 ${big ? "md:w-3/5" : "h-56"}`}>
                <Image src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} sizes={big ? "(min-width:768px) 40vw, 100vw" : "(min-width:768px) 30vw, 100vw"}
                  className={`rounded-md border border-line ${big ? "h-auto w-full" : "h-full w-auto object-contain"}`} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-mute">{t(p.kind)}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm text-mute">{t(p.desc)}</p>
                <p className="mt-4 text-sm"><span className="font-medium">{t(p.role)}</span> · {t(p.period)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.tech.map((x) => <Tag key={x}>{x}</Tag>)}</div>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent">{t(c.view)} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
