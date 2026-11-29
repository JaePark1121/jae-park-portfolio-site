"use client";
import { ArrowRight, ArrowDown } from "lucide-react";
import type { L } from "@/lib/content";
import { useT } from "./Lang";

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
export function Status({ kind, children }: { kind: StatusKind | string; children: React.ReactNode }) {
  return <Tag className={status[kind as StatusKind] ?? status.existing}>{children}</Tag>;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-wider text-accent">{children}</p>;
}

type FlowNode = { t: L; d?: L };
/** A linear workflow diagram: horizontal on wide screens, vertical on phones. */
export function Flow({ nodes, active, label }: { nodes: FlowNode[]; active?: number; label?: string }) {
  const { t } = useT();
  // Short label-only chains stay horizontal and wrap on phones; chains with descriptions stack vertically.
  const stack = nodes.some((n) => n.d);
  return (
    <div>
      {label && <p className="mb-2 text-xs font-medium text-mute">{label}</p>}
      <ol className={`flex ${stack ? "flex-col items-start gap-y-1 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-y-2" : "flex-row flex-wrap items-stretch gap-y-2"}`}>
        {nodes.map((n, i) => (
          <li key={i} className={`flex ${stack ? "flex-col items-start sm:flex-row sm:items-center" : "flex-row items-center"}`}>
            <div className={`rounded-md border px-3 py-2 text-sm transition-colors duration-300 ${active === i ? "border-accent bg-accent/10 text-accent" : "border-line bg-white"}`}>
              <div className="font-medium">{t(n.t)}</div>{n.d && <div className="text-xs text-mute">{t(n.d)}</div>}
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
