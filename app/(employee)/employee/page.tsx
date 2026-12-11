import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { IconClock } from "@/app/_components/icons";
import { EMPLOYEE_TASKS } from "@/app/_lib/mock";
import { WORK_ORDER_STATUS } from "@/app/_lib/status";

export const metadata: Metadata = { title: "Beranda" };

export default function EmployeeHomePage() {
  const today = EMPLOYEE_TASKS;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] text-ink-soft">Selamat pagi,</p>
        <h1 className="text-lg font-bold text-ink">Rudi Hartono</h1>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ["Tugas hari ini", String(today.length)],
          ["Selesai", "0"],
          ["Komisi bln ini", "Rp —"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-[var(--radius-card)] border border-line bg-surface p-2.5"
          >
            <p className="text-[9px] text-muted">{label}</p>
            <p className="mt-0.5 text-base font-extrabold text-ink">{value}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-2 text-xs font-bold text-ink">Task inbox</h2>
        <div className="space-y-2">
          {today.map((t) => (
            <Link
              key={t.id}
              href={`/employee/work-orders/${t.id}`}
              className="block rounded-[var(--radius-card)] border border-line bg-surface p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold text-primary">
                  {t.id}
                </span>
                <StatusBadge status={WORK_ORDER_STATUS[t.status]} />
              </div>
              <p className="mt-1 text-sm font-semibold text-ink">{t.title}</p>
              <div className="mt-1 flex items-center justify-between text-[11px] text-ink-soft">
                <span>{t.customer}</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <IconClock size={12} /> {t.time}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <ButtonLink
        href="/employee/attendance"
        variant="primary"
        className="w-full"
      >
        Absen Masuk
      </ButtonLink>
    </div>
  );
}
