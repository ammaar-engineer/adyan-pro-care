import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Tabs } from "@/app/_components/tabs";
import { EMPLOYEES } from "@/app/_lib/mock";
import {
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "HR" };

export default function AdminHrPage() {
  const selected = EMPLOYEES[0];

  return (
    <>
      <Crumbs items={[{ label: "Admin", href: "/admin" }, { label: "HR" }]} />
      <PageHeader
        title="SDM"
        subtitle="Karyawan, absensi, payroll, dan komisi."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Karyawan
            </ButtonLink>
          </>
        }
      />

      <Tabs
        tabs={[
          {
            label: "Karyawan",
            content: (
              <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                  <table className="w-full text-left text-[10px]">
                    <thead>
                      <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                        <th className="px-2.5 py-2 font-semibold">Nama</th>
                        <th className="px-2.5 py-2 font-semibold">Peran</th>
                        <th className="px-2.5 py-2 font-semibold">WO aktif</th>
                        <th className="px-2.5 py-2 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {EMPLOYEES.map((e) => (
                        <tr
                          key={e.id}
                          className="border-b border-line last:border-0"
                        >
                          <td className="px-2.5 py-2.5 font-semibold text-primary">
                            {e.name}
                          </td>
                          <td className="px-2.5 py-2.5 text-ink-soft">
                            {e.role}
                          </td>
                          <td className="px-2.5 py-2.5 text-ink-soft">
                            {e.activeWO}
                          </td>
                          <td className="px-2.5 py-2.5">
                            <Badge
                              tone={e.status === "Aktif" ? "accent" : "neutral"}
                            >
                              {e.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-full bg-fill text-xs font-bold text-ink">
                      {selected.initials}
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                        {selected.id}
                      </p>
                      <h3 className="text-base font-bold text-ink">
                        {selected.name}
                      </h3>
                      <p className="text-[11px] text-ink-soft">
                        {selected.role} · {selected.status}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-md border border-line p-2">
                      <p className="text-[9px] text-muted">WO aktif</p>
                      <p className="text-base font-extrabold text-ink">
                        {selected.activeWO}
                      </p>
                    </div>
                    <div className="rounded-md border border-line p-2">
                      <p className="text-[9px] text-muted">Komisi bulan ini</p>
                      <p className="text-base font-extrabold text-ink">Rp —</p>
                    </div>
                  </div>
                  <p className="mb-1.5 mt-3 text-[11px] font-bold text-ink">
                    Work order ditugaskan
                  </p>
                  <div className="space-y-2">
                    <RecordLink
                      href="/admin/work-orders"
                      title="WO-1180"
                      subtitle="Dikerjakan · Avanza"
                    />
                    <RecordLink
                      href="/admin/work-orders"
                      title="WO-1175"
                      subtitle="Dikerjakan · Brio"
                    />
                  </div>
                  <p className="mb-1.5 mt-3 text-[11px] font-bold text-ink">
                    Komisi terkait
                  </p>
                  <RecordLink
                    href="/admin/sales"
                    title="Dari INV-2201"
                    subtitle="Sales · dasar komisi"
                  />
                  <RelationMap
                    nodes={[
                      { label: "Karyawan", current: true },
                      { label: "Work Order" },
                      { label: "Komisi (Sales)" },
                    ]}
                  />
                </div>
              </div>
            ),
          },
          {
            label: "Absensi",
            content: (
              <p className="text-[11px] text-ink-soft">
                Validasi absensi (lokasi/perangkat) belum final — keputusan
                terbuka.
              </p>
            ),
          },
          {
            label: "Payroll",
            content: (
              <p className="text-[11px] text-ink-soft">
                Daftar payroll per periode.
              </p>
            ),
          },
          {
            label: "Komisi",
            content: (
              <p className="text-[11px] text-ink-soft">
                Komisi bersumber dari Sales/WO.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
