import { Github, Linkedin, FileDown } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME, NAME } from "@/lib/content";

const ghost = "inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2.5 text-sm transition-colors hover:border-white";
// No email or phone on purpose: the application asks applicants to exclude personal contact details.
export default function Contact() {
  return (
    <footer id="contact" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <h2 className="text-3xl font-semibold tracking-tight">Thanks for reading</h2>
        <p className="mt-3 max-w-xl text-white/70">I&apos;m looking for software engineering internships. My resume and code are below.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={RESUME} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-ink"><FileDown size={15} />Resume</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={ghost}><Github size={15} />GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={ghost}><Linkedin size={15} />LinkedIn</a>
        </div>
        <p className="mt-12 text-xs text-white/50">© {new Date().getFullYear()} {NAME}</p>
      </div>
    </footer>
  );
}
