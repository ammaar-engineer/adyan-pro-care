"use client";

import { useState } from "react";
import { Badge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { IconCheck, IconClock } from "@/app/_components/icons";

export function AttendancePanel() {
  const [checkedIn, setCheckedIn] = useState(false);

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4 text-center">
        <Badge tone={checkedIn ? "accent" : "neutral"}>
          {checkedIn ? "Sudah absen" : "Belum absen"}
        </Badge>
        <p className="mt-3 text-[11px] text-muted">Waktu sekarang</p>
        <p className="text-2xl font-extrabold tabular-nums text-ink">08:12</p>
        <p className="text-[11px] text-ink-soft">Senin, 14 Desember 2026</p>
        <Button
          variant={checkedIn ? "default" : "primary"}
          className="mt-4 w-full"
          onClick={() => setCheckedIn((v) => !v)}
        >
          {checkedIn ? "Absen Keluar" : "Absen Masuk"}
        </Button>
        <p className="mt-2 text-[9px] text-muted">
          Validasi lokasi/perangkat belum final — keputusan terbuka (PRD §6).
        </p>
      </div>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <h2 className="mb-2 text-xs font-bold text-ink">Riwayat minggu ini</h2>
        <ul className="space-y-2 text-[11px]">
          {[
            ["Senin", "08:05 – 17:02", true],
            ["Minggu", "Libur", false],
            ["Sabtu", "08:10 – 16:45", true],
          ].map(([day, time, ok]) => (
            <li
              key={day as string}
              className="flex items-center justify-between border-b border-line pb-2 last:border-0"
            >
              <span className="text-ink-soft">{day}</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                {ok ? (
                  <IconCheck size={12} className="text-primary" />
                ) : (
                  <IconClock size={12} className="text-muted" />
                )}
                {time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
