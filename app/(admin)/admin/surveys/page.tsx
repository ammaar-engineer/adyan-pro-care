import type { Metadata } from "next";
import { Badge, StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Tabs } from "@/app/_components/tabs";
import { SURVEYS } from "@/app/_lib/mock";
import { SURVEY_STATUS } from "@/app/_lib/status";
import {
  Callout,
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
  RelationPanel,
} from "../../_components/admin-ui";
import { type Column, DataTable, type Row } from "../../_components/data-table";

export const metadata: Metadata = { title: "Surveys" };

export default function AdminSurveysPage() {
  const columns: Column[] = [
    { key: "id", label: "Survey", sortable: true },
    { key: "booking", label: "Booking" },
    { key: "customer", label: "Pelanggan", sortable: true },
    { key: "vehicle", label: "Kendaraan" },
    { key: "estimate", label: "Estimasi", align: "right" },
    { key: "status", label: "Status" },
    { key: "action", label: "Aksi", align: "right" },
  ];

  const rows: Row[] = SURVEYS.map((s) => ({
    id: s.id,
    searchText: `${s.id} ${s.booking} ${s.customer} ${s.vehicle}`,
    sortValues: { id: s.id, customer: s.customer },
    cells: {
      id: <span className="font-mono font-semibold text-primary">{s.id}</span>,
      booking: s.booking,
      customer: <span className="font-semibold text-ink">{s.customer}</span>,
      vehicle: s.vehicle,
      estimate: s.estimate,
      status: <StatusBadge status={SURVEY_STATUS[s.status]} />,
      action: <span className="font-semibold text-primary">Buka</span>,
    },
  }));

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Surveys" }]}
      />
      <PageHeader
        title="Survey & Quotation"
        subtitle="Kelola survey kendaraan dan penawaran harga."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Survey Baru
            </ButtonLink>
          </>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder="Cari survey / pelanggan"
      />

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            Detail Survey (contoh SRV-0044)
          </h2>
          <Badge>Sub-rute /admin/surveys/[id]</Badge>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  Survey
                </p>
                <h3 className="font-mono text-lg font-bold text-ink">
                  SRV-0044
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Dari booking BK-1A2B · Siti Aminah
                </p>
              </div>
              <StatusBadge status={SURVEY_STATUS.awaiting_quote} />
            </div>
            <div className="mt-3">
              <Tabs
                tabs={[
                  {
                    label: "Quotation",
                    content: (
                      <div className="overflow-x-auto rounded-md border border-line">
                        <table className="w-full text-left text-[10px]">
                          <thead>
                            <tr className="border-b border-line bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                              <th className="px-2 py-1.5 font-semibold">
                                Item
                              </th>
                              <th className="px-2 py-1.5 font-semibold">Qty</th>
                              <th className="px-2 py-1.5 font-semibold">
                                Harga
                              </th>
                              <th className="px-2 py-1.5 font-semibold">
                                Subtotal
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-line">
                              <td className="px-2 py-2">Jasa servis AC</td>
                              <td className="px-2 py-2">1</td>
                              <td className="px-2 py-2">Rp —</td>
                              <td className="px-2 py-2">Rp —</td>
                            </tr>
                            <tr>
                              <td className="px-2 py-2">Freon R134a</td>
                              <td className="px-2 py-2">2</td>
                              <td className="px-2 py-2">Rp —</td>
                              <td className="px-2 py-2">Rp —</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ),
                  },
                  {
                    label: "Ringkasan",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        Survey kendaraan Honda Brio, keluhan AC kurang dingin.
                      </p>
                    ),
                  },
                  {
                    label: "Temuan Survey",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        Kebocoran freon pada sambungan evaporator.
                      </p>
                    ),
                  },
                  {
                    label: "Riwayat",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        Dibuat → survey → menunggu quotation.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
            <Callout>
              <div className="flex flex-wrap gap-1.5">
                <ButtonLink href="#" variant="default" size="sm">
                  + Tambah Item
                </ButtonLink>
                <ButtonLink href="#" variant="default" size="sm">
                  Simpan Draft
                </ButtonLink>
                <ButtonLink href="#" variant="primary" size="sm">
                  Kirim Quotation
                </ButtonLink>
                <ButtonLink href="/admin/work-orders" variant="dark" size="sm">
                  Jadikan Work Order
                </ButtonLink>
              </div>
            </Callout>
          </div>

          <RelationPanel note="Harga & total quotation dihitung server; klien hanya menampilkan.">
            <RecordLink
              href="/admin/bookings"
              title="BK-1A2B"
              subtitle="Booking asal"
            />
            <RecordLink
              href="/admin/customers"
              title="Siti Aminah"
              subtitle="CUST-0104 · Pelanggan"
            />
            <RecordLink
              href="/admin/customers"
              title="Honda Brio"
              subtitle="B 8899 KL · Kendaraan"
            />
            <RecordLink
              href="/admin/work-orders"
              title="Belum ada WO"
              subtitle="Buat setelah quotation disetujui"
            />
          </RelationPanel>
        </div>
        <RelationMap
          nodes={[
            { label: "Booking" },
            { label: "Survey", current: true },
            { label: "Quotation" },
            { label: "Work Order" },
          ]}
        />
      </div>
    </>
  );
}
