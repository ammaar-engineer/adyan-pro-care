import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { IconArrowLeft, IconCheck } from "@/app/_components/icons";
import { EMPLOYEE_TASKS } from "@/app/_lib/mock";
import { WORK_ORDER_STATUS } from "@/app/_lib/status";
import { PRICE_PLACEHOLDER } from "@/app/_lib/utils";

export function generateStaticParams() {
  return EMPLOYEE_TASKS.map((t) => ({ id: t.id }));
}

export const metadata: Metadata = { title: "Work Order" };

const STAGES = [
  "Terima kendaraan",
  "Pengerjaan servis",
  "Quality check",
  "Siap diambil",
];

export default async function EmployeeWorkOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const task = EMPLOYEE_TASKS.find((t) => t.id === id);
  if (!task) notFound();

  return (
    <div className="space-y-4">
      <Link
        href="/employee"
        className="inline-flex items-center gap-1.5 text-[11px] text-ink-soft"
      >
        <IconArrowLeft size={14} /> Kembali
      </Link>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] font-semibold text-primary">
              {task.id}
            </p>
            <h1 className="mt-0.5 text-base font-bold text-ink">
              {task.title}
            </h1>
            <p className="text-[11px] text-ink-soft">{task.customer}</p>
          </div>
          <StatusBadge status={WORK_ORDER_STATUS[task.status]} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-md border border-line p-2">
            <p className="text-[9px] text-muted">Jadwal</p>
            <p className="font-semibold text-ink">{task.time}</p>
          </div>
          <div className="rounded-md border border-line p-2">
            <p className="text-[9px] text-muted">Estimasi biaya</p>
            <p className="font-semibold text-ink">{PRICE_PLACEHOLDER}</p>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <h2 className="mb-2.5 text-xs font-bold text-ink">Tahapan kerja</h2>
        <ol className="space-y-2.5">
          {STAGES.map((stage, i) => {
            const done = i === 0;
            const current = i === 1;
            return (
              <li key={stage} className="flex items-center gap-2.5 text-[11px]">
                <span
                  className={
                    done
                      ? "grid size-5 place-items-center rounded-full bg-primary text-white"
                      : current
                        ? "size-5 rounded-full border-2 border-primary ring-4 ring-primary-soft"
                        : "size-5 rounded-full border-2 border-line-strong"
                  }
                >
                  {done ? <IconCheck size={11} /> : null}
                </span>
                <span
                  className={
                    current
                      ? "font-semibold text-ink"
                      : done
                        ? "text-ink"
                        : "text-muted"
                  }
                >
                  {stage}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <h2 className="mb-2 text-xs font-bold text-ink">Checklist</h2>
        <ul className="space-y-1.5 text-[11px] text-ink-soft">
          <li className="flex items-center gap-2">
            <IconCheck size={13} className="text-primary" /> Periksa kondisi
            kendaraan
          </li>
          <li className="flex items-center gap-2">
            <IconCheck size={13} className="text-primary" /> Ganti oli & filter
          </li>
          <li className="flex items-center gap-2">
            <span className="size-3.5 rounded border border-line-strong" /> Uji
            jalan
          </li>
        </ul>
      </div>

      <div className="flex gap-2">
        <Button variant="default" className="flex-1" disabled>
          Tunda
        </Button>
        <Button variant="primary" className="flex-1">
          Update Status
        </Button>
      </div>
      <p className="text-center text-[9px] text-muted">
        Perubahan status menunggu konfirmasi server (offline read-only).
      </p>
    </div>
  );
}
