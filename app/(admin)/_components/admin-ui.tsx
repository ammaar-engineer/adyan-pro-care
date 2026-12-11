import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/app/_components/icons";
import { cn } from "@/app/_lib/utils";

export function Crumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-2 text-[10px] text-muted">
      {items.map((it, i) => (
        <span key={`${it.label}-${i}`}>
          {i > 0 ? <span className="mx-1.5">/</span> : null}
          {it.href ? (
            <Link href={it.href} className="hover:text-ink">
              {it.label}
            </Link>
          ) : (
            <span className="text-ink-soft">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-ink">{title}</h1>
        {subtitle ? (
          <p className="mt-0.5 text-[11px] text-ink-soft">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start justify-between gap-2 rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
      <div>
        <p className="text-[10px] text-ink-soft">{label}</p>
        <p className="mt-1.5 text-2xl font-extrabold leading-none text-ink">
          {value}
        </p>
        {hint ? <p className="mt-1 text-[9px] text-muted">{hint}</p> : null}
      </div>
      <span className="size-7 rounded-md border border-line bg-fill" />
    </div>
  );
  return href ? (
    <Link href={href} className="block transition-shadow hover:shadow-sm">
      {inner}
    </Link>
  ) : (
    inner
  );
}

export function RecordLink({
  href,
  title,
  subtitle,
  trailing,
}: {
  href: string;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-2 rounded-md border border-line px-2.5 py-2 text-[10px] hover:border-line-strong"
    >
      <span className="min-w-0">
        <span className="block truncate font-semibold text-ink">{title}</span>
        {subtitle ? (
          <span className="block truncate text-[9px] text-muted">
            {subtitle}
          </span>
        ) : null}
      </span>
      {trailing ?? (
        <IconArrowRight size={14} className="shrink-0 text-primary" />
      )}
    </Link>
  );
}

export function RelationPanel({
  title = "Record terkait",
  children,
  note,
}: {
  title?: string;
  children: ReactNode;
  note?: string;
}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
      <h3 className="mb-2.5 text-xs font-bold text-ink">{title}</h3>
      <div className="space-y-2">{children}</div>
      {note ? (
        <p className="mt-2.5 rounded-md border border-dashed border-line-strong bg-canvas p-2 text-[9.5px] text-ink-soft">
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function RelationMap({
  nodes,
}: {
  nodes: { label: string; current?: boolean }[];
}) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[9px]">
      {nodes.map((n, i) => (
        <span key={`${n.label}-${i}`} className="flex items-center gap-1.5">
          {i > 0 ? <span className="text-muted">→</span> : null}
          <span
            className={cn(
              "rounded border px-1.5 py-1",
              n.current
                ? "border-transparent bg-primary-soft font-bold text-primary-hover"
                : "border-line bg-surface text-ink-soft",
            )}
          >
            {n.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-line-strong bg-canvas p-2.5 text-[9.5px] text-ink-soft">
      {children}
    </div>
  );
}

export function MiniBarChart({
  bars,
  labels,
}: {
  bars: { pct: number; active?: boolean }[];
  labels: string[];
}) {
  return (
    <div>
      <div className="flex h-32 items-end justify-around gap-2 border-b border-l border-line px-3 pt-3">
        {bars.map((b, i) => (
          <div
            key={`bar-${i}-${b.pct}`}
            style={{ height: `${b.pct}%` }}
            className={cn(
              "w-[9%] rounded-t",
              b.active
                ? "bg-primary"
                : i % 2 === 0
                  ? "bg-fill"
                  : "bg-line-strong",
            )}
          />
        ))}
      </div>
      <div className="flex justify-around pt-1.5 text-[8px] text-muted">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export function AttentionList({
  items,
}: {
  items: { label: string; module: string; href: string }[];
}) {
  return (
    <div className="space-y-2">
      {items.map((it) => (
        <RecordLink
          key={it.label}
          href={it.href}
          title={it.label}
          subtitle={it.module}
        />
      ))}
    </div>
  );
}
