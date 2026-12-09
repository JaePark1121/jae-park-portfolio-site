"use client";
import { Github, Linkedin, FileDown } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME, NAME, PORTFOLIO_PDF } from "@/lib/content";
import { useT } from "@/lib/i18n";

const ghost = "inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2.5 text-sm transition-colors hover:border-white";
// No email or phone on purpose: the application asks applicants to exclude personal contact details.
export default function Contact() {
  const { t } = useT();
  return (
    <footer id="contact" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <h2 className="text-3xl font-semibold tracking-tight">{t("Thanks for reading", "읽어 주셔서 감사합니다")}</h2>
        <p className="mt-3 max-w-xl text-white/70">{t("I'm looking for software engineering internships. My resume and code are below.", "소프트웨어 엔지니어링 인턴십 기회를 찾고 있습니다. 이력서와 코드는 아래에서 보실 수 있습니다.")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={RESUME} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-ink"><FileDown size={15} />{t("Resume", "이력서")}</a>
          <a href={PORTFOLIO_PDF} download className={ghost}><FileDown size={15} />{t("Download Portfolio (PDF)", "포트폴리오 PDF (영문)")}</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={ghost}><Github size={15} />GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={ghost}><Linkedin size={15} />LinkedIn</a>
        </div>
        <p className="mt-12 text-xs text-white/50">© {new Date().getFullYear()} {NAME}</p>
      </div>
    </footer>
  );
}
