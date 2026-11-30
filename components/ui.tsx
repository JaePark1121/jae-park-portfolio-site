"use client";
import { ArrowRight, ArrowDown } from "lucide-react";

export function Section({ id, title, sub, children, tone }: { id: string; title: string; sub?: React.ReactNode; children: React.ReactNode; tone?: "wash" }) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${tone === "wash" ? "border-y border-line bg-wash" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {sub && <div className="mt-3 max-w-3xl text-mute">{sub}</div>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${className || "border-line bg-white text-mute"}`}>{children}</span>;
}

const status = {
  integrated: "border-emerald-300 bg-emerald-50 text-emerald-800",
  prototype: "border-amber-300 bg-amber-50 text-amber-800",
  existing: "border-slate-300 bg-slate-100 text-slate-700",
  solo: "border-accent/40 bg-accent/10 text-accent",
};
export type StatusKind = keyof typeof status;
export function Status({ kind, children }: { kind: StatusKind; children: React.ReactNode }) {
  return <Tag className={status[kind]}>{children}</Tag>;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-wider text-accent">{children}</p>;
}

export function Prose({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-3xl space-y-4 text-[1.0625rem] leading-relaxed text-ink/85 ${className}`}>{children}</div>;
}

type FlowNode = { t: string; d?: string };
/** A linear workflow diagram. Chains with descriptions stack vertically on phones. */
export function Flow({ nodes, label }: { nodes: FlowNode[]; label?: string }) {
  const stack = nodes.some((n) => n.d);
  return (
    <div>
      {label && <p className="mb-2 text-xs font-medium text-mute">{label}</p>}
      <ol className={`flex ${stack ? "flex-col items-start gap-y-1 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-y-2" : "flex-row flex-wrap items-stretch gap-y-2"}`}>
        {nodes.map((n, i) => (
          <li key={i} className={`flex ${stack ? "flex-col items-start sm:flex-row sm:items-center" : "flex-row items-center"}`}>
            <div className="rounded-md border border-line bg-white px-3 py-2 text-sm">
              <div className="font-medium">{n.t}</div>{n.d && <div className="text-xs text-mute">{n.d}</div>}
            </div>
            {i < nodes.length - 1 && <>
              <ArrowRight size={14} className={`mx-1.5 shrink-0 text-mute ${stack ? "hidden sm:block" : ""}`} aria-hidden />
              {stack && <ArrowDown size={14} className="my-0.5 ml-4 shrink-0 text-mute sm:hidden" aria-hidden />}
            </>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Light browser chrome around a desktop screenshot. */
export function BrowserFrame({ children, label, className = "" }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-white shadow-sm ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-wash px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        {label && <span className="ml-3 truncate text-xs text-mute">{label}</span>}
      </div>
      {children}
    </div>
  );
}

/** A simple phone outline around an Android screenshot. */
export function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[2rem] border-[6px] border-ink bg-ink p-0.5 shadow-lg ${className}`}><div className="overflow-hidden rounded-[1.5rem] bg-white">{children}</div></div>;
}

/** A laptop outline around a desktop screenshot. */
export function LaptopFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="mx-[6%] rounded-t-xl border-[8px] border-b-0 border-ink bg-ink shadow-lg sm:border-[12px] sm:border-b-0"><div className="overflow-hidden bg-white">{children}</div></div>
      <div className="relative h-3 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 sm:h-4"><span className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-md bg-slate-400" /></div>
    </div>
  );
}

export function SourceLink({ href, children = "View source on GitHub" }: { href: string; children?: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
      {children}
    </a>
  );
}
