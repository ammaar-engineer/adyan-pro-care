import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import {
  Crumbs,
  MiniBarChart,
  PageHeader,
  RecordLink,
  StatCard,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Reports" };

const MODULES = [
  {
    label: "Bookings",
    desc: "volume & konversi",
    href: "/admin/bookings",
    metric: "Total booking",
    value: "128",
  },
  {
    label: "Sales",
    desc: "pendapatan & pembayaran",
    href: "/admin/sales",
    metric: "Pendapatan",
    value: "Rp —",
  },
  {
    label: "Finance",
    desc: "kas & pengeluaran",
    href: "/admin/finance",
    metric: "Pengeluaran",
    value: "Rp —",
  },
  {
    label: "Inventory",
    desc: "pemakaian & nilai stok",
    href: "/admin/inventory",
    metric: "Nilai stok",
    value: "Rp —",
  },
  {
    label: "HR",
    desc: "produktivitas & komisi",
    href: "/admin/hr",
    metric: "Utilisasi teknisi",
    value: "76%",
  },
];

const BARS = [40, 62, 55, 80, 68, 95];
const LABELS = ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export default function AdminReportsPage() {
  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Reports" }]}
      />
      <PageHeader
        title="Laporan"
        subtitle="Filter periode dan jenis laporan."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Des 2026 ▾
            </ButtonLink>
            <ButtonLink href="#" variant="default" size="sm">
              Semua jenis ▾
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              Ekspor
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total booking" value="128" hint="Bookings" />
        <StatCard label="Pendapatan" value="Rp —" hint="Sales" />
        <StatCard label="Pengeluaran" value="Rp —" hint="Finance" />
        <StatCard label="Utilisasi teknisi" value="76%" hint="HR" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold text-ink">
              Tren pendapatan vs pengeluaran
            </h2>
            <Badge>6 bulan</Badge>
          </div>
          <MiniBarChart
            bars={BARS.map((pct, i) => ({
              pct,
              active: i === BARS.length - 1,
            }))}
            labels={LABELS}
          />
          <p className="mt-2 text-[9px] text-muted">
            Definisi metrik (revenue recognition, dsb.) belum disahkan — grafik
            ilustratif.
          </p>
        </div>

        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
          <h2 className="mb-2.5 text-xs font-bold text-ink">
            Sumber data &amp; tautan
          </h2>
          <div className="space-y-2">
            {MODULES.map((m) => (
              <RecordLink
                key={m.label}
                href={m.href}
                title={m.label}
                subtitle={m.desc}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-xs font-bold text-ink">Tabel ringkasan</h2>
          <Badge>per modul</Badge>
        </div>
        <div className="overflow-x-auto rounded-md border border-line">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="border-b border-line bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                <th className="px-2.5 py-2 font-semibold">Modul</th>
                <th className="px-2.5 py-2 font-semibold">Metrik</th>
                <th className="px-2.5 py-2 font-semibold">Nilai</th>
                <th className="px-2.5 py-2 font-semibold">Periode</th>
                <th className="px-2.5 py-2" />
              </tr>
            </thead>
            <tbody>
              {MODULES.map((m) => (
                <tr
                  key={m.label}
                  className="border-b border-line last:border-0"
                >
                  <td className="px-2.5 py-2.5 font-semibold text-ink">
                    {m.label}
                  </td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{m.metric}</td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{m.value}</td>
                  <td className="px-2.5 py-2.5 text-ink-soft">Des 2026</td>
                  <td className="px-2.5 py-2.5 text-right font-semibold text-primary">
                    Detail →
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
