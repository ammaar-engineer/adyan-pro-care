import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import {
  OVERVIEW_ATTENTION,
  OVERVIEW_KPIS,
  RECENT_ACTIVITY,
  TREND_BARS,
} from "@/app/_lib/mock";
import {
  AttentionList,
  Crumbs,
  MiniBarChart,
  PageHeader,
  StatCard,
} from "../_components/admin-ui";

export const metadata: Metadata = { title: "Overview" };

export default function AdminOverviewPage() {
  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Overview" }]}
      />
      <PageHeader
        title="Ringkasan Operasional"
        subtitle="Selamat datang kembali. Berikut kondisi hari ini."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Hari ini ▾
            </ButtonLink>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {OVERVIEW_KPIS.map((k) => (
          <StatCard
            key={k.label}
            label={k.label}
            value={k.value}
            hint={k.hint}
            href={k.href}
          />
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold text-ink">Tren booking 7 hari</h2>
            <Badge>7 hari</Badge>
          </div>
          <MiniBarChart
            bars={TREND_BARS.map((b) => ({
              pct: b.pct,
              active: "active" in b ? b.active : false,
            }))}
            labels={TREND_BARS.map((b) => b.day)}
          />
          <p className="mt-2 text-[9px] text-muted">
            Metrik final mengikuti definisi Reports yang belum disahkan.
          </p>
        </div>

        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
          <h2 className="mb-2.5 text-xs font-bold text-ink">Perlu perhatian</h2>
          <AttentionList items={OVERVIEW_ATTENTION.map((a) => ({ ...a }))} />
        </div>
      </div>

      <div className="mt-3 rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-xs font-bold text-ink">Aktivitas terbaru</h2>
          <ButtonLink href="/admin/bookings" variant="default" size="sm">
            Lihat semua
          </ButtonLink>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                <th className="px-2.5 py-2 font-semibold">Waktu</th>
                <th className="px-2.5 py-2 font-semibold">Entitas</th>
                <th className="px-2.5 py-2 font-semibold">Aktivitas</th>
                <th className="px-2.5 py-2 font-semibold">Oleh</th>
                <th className="px-2.5 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_ACTIVITY.map((a, i) => (
                <tr
                  key={`${a.entity}-${a.time}-${i}`}
                  className="border-b border-line last:border-0"
                >
                  <td className="px-2.5 py-2.5 text-ink-soft">{a.time}</td>
                  <td className="px-2.5 py-2.5 font-semibold text-ink">
                    {a.entity}
                  </td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{a.activity}</td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{a.by}</td>
                  <td className="px-2.5 py-2.5">
                    <Badge
                      tone={
                        a.status === "Lunas" || a.status === "Baru"
                          ? "accent"
                          : "neutral"
                      }
                    >
                      {a.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
