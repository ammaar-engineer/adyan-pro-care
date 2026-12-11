import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { PRICE_PLACEHOLDER } from "@/app/_lib/utils";

export const metadata: Metadata = { title: "Komisi" };

const ROWS = [
  {
    period: "Des 2026 (berjalan)",
    base: "4 WO",
    amount: PRICE_PLACEHOLDER,
    status: "Berjalan",
  },
  {
    period: "Nov 2026",
    base: "12 WO",
    amount: PRICE_PLACEHOLDER,
    status: "Dibayar",
  },
  {
    period: "Okt 2026",
    base: "14 WO",
    amount: PRICE_PLACEHOLDER,
    status: "Dibayar",
  },
];

export default function EmployeeCommissionsPage() {
  return (
    <div>
      <h1 className="mb-1 text-lg font-bold text-ink">Komisi</h1>
      <p className="mb-4 text-[11px] text-ink-soft">
        Bersumber dari Work Order &amp; Sales.
      </p>

      <div className="mb-4 rounded-[var(--radius-card)] border border-line bg-surface p-4">
        <p className="text-[10px] text-muted">Total komisi bulan ini</p>
        <p className="mt-1 text-2xl font-extrabold text-ink">
          {PRICE_PLACEHOLDER}
        </p>
        <p className="text-[10px] text-muted">
          Dihitung server berdasarkan WO/invoice lunas.
        </p>
      </div>

      <div className="space-y-2">
        {ROWS.map((r) => (
          <div
            key={r.period}
            className="rounded-[var(--radius-card)] border border-line bg-surface p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">{r.period}</span>
              <Badge tone={r.status === "Dibayar" ? "accent" : "neutral"}>
                {r.status}
              </Badge>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-ink-soft">
              <span>{r.base}</span>
              <span className="font-semibold text-ink">{r.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
