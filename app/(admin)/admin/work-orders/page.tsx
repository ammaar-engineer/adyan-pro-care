import type { Metadata } from "next";
import { Badge, StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { IconCheck } from "@/app/_components/icons";
import { WORK_ORDERS } from "@/app/_lib/mock";
import { WORK_ORDER_STATUS } from "@/app/_lib/status";
import {
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
  RelationPanel,
} from "../../_components/admin-ui";
import { type Column, DataTable, type Row } from "../../_components/data-table";

export const metadata: Metadata = { title: "Work Orders" };

const STAGES = [
  "Terima kendaraan",
  "Pengerjaan servis",
  "Quality check",
  "Siap diambil",
];

export default function AdminWorkOrdersPage() {
  const columns: Column[] = [
    { key: "id", label: "WO", sortable: true },
    { key: "booking", label: "Booking" },
    { key: "customer", label: "Pelanggan", sortable: true },
    { key: "technician", label: "Teknisi" },
    { key: "progress", label: "Progres", align: "right" },
    { key: "status", label: "Status" },
    { key: "action", label: "Aksi", align: "right" },
  ];

  const rows: Row[] = WORK_ORDERS.map((w) => ({
    id: w.id,
    searchText: `${w.id} ${w.booking} ${w.customer} ${w.vehicle}`,
    sortValues: { id: w.id, customer: w.customer },
    cells: {
      id: <span className="font-mono font-semibold text-primary">{w.id}</span>,
      booking: w.booking,
      customer: <span className="font-semibold text-ink">{w.customer}</span>,
      technician: w.technician ?? <Badge tone="danger">—</Badge>,
      progress: `${w.progress}%`,
      status: <StatusBadge status={WORK_ORDER_STATUS[w.status]} />,
      action: (
        <span className="font-semibold text-primary">
          {w.technician ? "Buka" : "Assign"}
        </span>
      ),
    },
  }));

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Work Orders" }]}
      />
      <PageHeader
        title="Work Orders"
        subtitle="Kelola pekerjaan, assignment teknisi, dan progres."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Work Order
            </ButtonLink>
          </>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder="Cari WO / pelanggan / plat"
      />

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            Detail Work Order (contoh WO-1180)
          </h2>
          <Badge>Sub-rute /admin/work-orders/[id]</Badge>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  Work Order
                </p>
                <h3 className="font-mono text-lg font-bold text-ink">
                  WO-1180
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Dari BK-2F9A · Toyota Avanza · B 1234 XYZ
                </p>
              </div>
              <StatusBadge status={WORK_ORDER_STATUS.in_progress} />
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-md border border-line p-2.5">
                <p className="mb-1.5 text-[11px] font-bold text-ink">
                  Assignment teknisi
                </p>
                <RecordLink
                  href="/admin/hr"
                  title="Rudi Hartono"
                  subtitle="Teknisi · EMP-0031"
                />
                <ButtonLink
                  href="#"
                  variant="default"
                  size="sm"
                  className="mt-2 w-full"
                >
                  Ganti / Tambah Teknisi
                </ButtonLink>
              </div>
              <div className="rounded-md border border-line p-2.5">
                <p className="mb-1.5 text-[11px] font-bold text-ink">
                  Material terpakai
                </p>
                <RecordLink
                  href="/admin/inventory"
                  title="Oli 5W-30 · 4L"
                  subtitle="Stok: 12"
                />
                <ButtonLink
                  href="#"
                  variant="default"
                  size="sm"
                  className="mt-2 w-full"
                >
                  + Pakai Material
                </ButtonLink>
              </div>
            </div>

            <p className="mb-2 mt-3 text-[11px] font-bold text-ink">
              Tahapan pekerjaan
            </p>
            <ol className="space-y-2.5">
              {STAGES.map((stage, i) => {
                const done = i < 2;
                return (
                  <li
                    key={stage}
                    className="flex items-center gap-2.5 text-[11px]"
                  >
                    <span
                      className={
                        done
                          ? "grid size-4 place-items-center rounded-full bg-primary text-white"
                          : "size-4 rounded-full border-2 border-line-strong"
                      }
                    >
                      {done ? <IconCheck size={10} /> : null}
                    </span>
                    <span className={done ? "text-ink" : "text-muted"}>
                      {stage}
                    </span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 flex gap-1.5">
              <ButtonLink href="/admin/sales" variant="dark" size="sm">
                Buat Invoice
              </ButtonLink>
              <ButtonLink href="#" variant="default" size="sm">
                Update Status
              </ButtonLink>
            </div>
          </div>

          <RelationPanel>
            <RecordLink
              href="/admin/bookings"
              title="BK-2F9A"
              subtitle="Booking asal"
            />
            <RecordLink
              href="/admin/customers"
              title="Budi Santoso"
              subtitle="Pelanggan"
            />
            <RecordLink
              href="/admin/hr"
              title="Rudi Hartono"
              subtitle="Teknisi · HR"
            />
            <RecordLink
              href="/admin/inventory"
              title="Oli 5W-30"
              subtitle="Material · Inventory"
            />
            <RecordLink
              href="/admin/sales"
              title="INV-2201"
              subtitle="Invoice terkait"
            />
          </RelationPanel>
        </div>
        <RelationMap
          nodes={[
            { label: "Booking" },
            { label: "Work Order", current: true },
            { label: "HR/Teknisi" },
            { label: "Inventory" },
            { label: "Invoice" },
          ]}
        />
      </div>
    </>
  );
}
