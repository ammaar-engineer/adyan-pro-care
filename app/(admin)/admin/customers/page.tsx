import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Tabs } from "@/app/_components/tabs";
import { CUSTOMERS } from "@/app/_lib/mock";
import { cn } from "@/app/_lib/utils";
import {
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Customers" };

export default function AdminCustomersPage() {
  const selected = CUSTOMERS[0];

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Customers" }]}
      />
      <PageHeader
        title="Pelanggan"
        subtitle="CRM pelanggan dan kendaraan."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Pelanggan
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-3 lg:grid-cols-[1fr_1.4fr]">
        {/* List */}
        <div>
          <div className="overflow-x-auto rounded-lg border border-line bg-surface">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                  <th className="px-2.5 py-2 font-semibold">Pelanggan</th>
                  <th className="px-2.5 py-2 font-semibold">Kontak</th>
                  <th className="px-2.5 py-2 font-semibold">Kend.</th>
                  <th className="px-2.5 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {CUSTOMERS.map((c) => (
                  <tr
                    key={c.id}
                    className={cn(
                      "border-b border-line last:border-0",
                      c.id === selected.id && "bg-primary-soft/30",
                    )}
                  >
                    <td className="px-2.5 py-2.5 font-semibold text-primary">
                      {c.name}
                    </td>
                    <td className="px-2.5 py-2.5 text-ink-soft">
                      {c.contactMasked}
                    </td>
                    <td className="px-2.5 py-2.5 text-ink-soft">
                      {c.vehicles}
                    </td>
                    <td className="px-2.5 py-2.5">
                      <Badge tone={c.status === "Aktif" ? "accent" : "neutral"}>
                        {c.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[9px] text-muted">
            Kontak ter-mask; detail penuh di halaman pelanggan (sesuai izin).
          </p>
        </div>

        {/* Detail hub */}
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-full bg-fill text-sm font-bold text-ink">
                {selected.initials}
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  {selected.id}
                </p>
                <h3 className="text-lg font-bold text-ink">{selected.name}</h3>
                <p className="text-[11px] text-ink-soft">
                  Pelanggan sejak {selected.since}
                </p>
              </div>
            </div>
            <Badge tone="accent">{selected.status}</Badge>
          </div>

          <div className="mt-3">
            <Tabs
              tabs={[
                {
                  label: "Ringkasan",
                  content: (
                    <div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          ["Total booking", "8"],
                          ["Invoice belum bayar", "0"],
                          ["Warranty aktif", "1"],
                        ].map(([l, v]) => (
                          <div
                            key={l}
                            className="rounded-md border border-line p-2"
                          >
                            <p className="text-[9px] text-muted">{l}</p>
                            <p className="text-base font-extrabold text-ink">
                              {v}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mb-1.5 mt-3 text-[11px] font-bold text-ink">
                        Kendaraan
                      </p>
                      <RecordLink
                        href="/admin/customers"
                        title="Toyota Avanza · B 1234 XYZ"
                        subtitle="2021 · Servis terakhir 13 Des"
                      />
                      <p className="mb-1.5 mt-3 text-[11px] font-bold text-ink">
                        Riwayat terbaru
                      </p>
                      <div className="space-y-2">
                        <RecordLink
                          href="/admin/bookings"
                          title="BK-2F9A · Ganti Oli"
                          subtitle="13 Des · dikerjakan"
                        />
                        <RecordLink
                          href="/admin/work-orders"
                          title="WO-1180"
                          subtitle="Work order aktif"
                        />
                        <RecordLink
                          href="/admin/sales"
                          title="INV-2201"
                          subtitle="Invoice · lunas"
                        />
                        <RecordLink
                          href="/admin/warranty"
                          title="WR-0044"
                          subtitle="Warranty · aktif"
                        />
                      </div>
                    </div>
                  ),
                },
                {
                  label: "Kendaraan",
                  content: (
                    <RecordLink
                      href="#"
                      title="Toyota Avanza · B 1234 XYZ"
                      subtitle="2021"
                    />
                  ),
                },
                {
                  label: "Booking",
                  content: (
                    <RecordLink
                      href="/admin/bookings"
                      title="BK-2F9A"
                      subtitle="Ganti Oli · dikerjakan"
                    />
                  ),
                },
                {
                  label: "Work Order",
                  content: (
                    <RecordLink
                      href="/admin/work-orders"
                      title="WO-1180"
                      subtitle="Aktif"
                    />
                  ),
                },
                {
                  label: "Invoice",
                  content: (
                    <RecordLink
                      href="/admin/sales"
                      title="INV-2201"
                      subtitle="Lunas"
                    />
                  ),
                },
                {
                  label: "Warranty",
                  content: (
                    <RecordLink
                      href="/admin/warranty"
                      title="WR-0044"
                      subtitle="Aktif"
                    />
                  ),
                },
              ]}
            />
          </div>
          <RelationMap
            nodes={[
              { label: "Customer", current: true },
              { label: "Booking" },
              { label: "WO" },
              { label: "Invoice" },
              { label: "Warranty" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
