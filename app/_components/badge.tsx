import type { ReactNode } from "react";
import type { StatusDef, Tone } from "@/app/_lib/status";
import { cn } from "@/app/_lib/utils";

const tones: Record<Tone, string> = {
  neutral: "bg-surface text-ink-soft border-line-strong",
  accent: "bg-primary-soft text-primary-hover border-transparent",
  dark: "bg-ink text-white border-ink",
  warn: "bg-warn-soft text-warn border-warn-line",
  danger: "bg-danger-soft text-danger border-danger-soft",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Badge status bersumber dari definisi status bersama (PRD §5). */
export function StatusBadge({ status }: { status: StatusDef }) {
  return <Badge tone={status.tone}>{status.label}</Badge>;
}
