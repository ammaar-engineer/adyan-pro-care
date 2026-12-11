import type { Metadata } from "next";
import { StatusBadge } from "@/app/_components/badge";
import { WARRANTIES } from "@/app/_lib/mock";
import { WARRANTY_STATUS } from "@/app/_lib/status";

export const metadata: Metadata = { title: "Warranty" };

export default function AccountWarrantyPage() {
  return (
    <div>
      <div className="mb-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Akun
        </p>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
          Warranty &amp; Klaim
        </h1>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {WARRANTIES.map((w) => (
          <div
            key={w.id}
            className="rounded-[var(--radius-card)] border border-line bg-surface p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-ink">
                {w.id}
              </span>
              <StatusBadge status={WARRANTY_STATUS[w.status]} />
            </div>
            <p className="mt-2 text-xs text-ink-soft">Sumber: {w.source}</p>
            <p className="text-[11px] text-muted">Berlaku s/d {w.validUntil}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
