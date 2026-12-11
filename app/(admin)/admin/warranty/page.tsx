import type { Metadata } from "next";
import { Badge, StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { IconCheck } from "@/app/_components/icons";
import { WARRANTIES } from "@/app/_lib/mock";
import { WARRANTY_STATUS } from "@/app/_lib/status";
import {
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
  RelationPanel,
} from "../../_components/admin-ui";
import { type Column, DataTable, type Row } from "../../_components/data-table";

export const metadata: Metadata = { title: "Warranty" };

const CLAIM_STAGES = [
  "Klaim diajukan pelanggan",
  "Verifikasi garansi",
  "Buat Work Order klaim",
  "Selesai",
];

export default function AdminWarrantyPage() {
  const columns: Column[] = [
    { key: "id", label: "Warranty", sortable: true },
    { key: "customer", label: "Pelanggan", sortable: true },
    { key: "source", label: "Sumber" },
    { key: "valid", label: "Berlaku s/d" },
    { key: "status", label: "Status" },
    { key: "action", label: "Aksi", align: "right" },
  ];

  const rows: Row[] = WARRANTIES.map((w) => ({
    id: w.id,
    searchText: `${w.id} ${w.customer} ${w.source}`,
    sortValues: { id: w.id, customer: w.customer },
    cells: {
      id: <span className="font-mono font-semibold text-primary">{w.id}</span>,
      customer: <span className="font-semibold text-ink">{w.customer}</span>,
      source: w.source,
      valid: w.validUntil,
      status: <StatusBadge status={WARRANTY_STATUS[w.status]} />,
      action: <span className="font-semibold text-primary">Buka</span>,
    },
  }));

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Warranty" }]}
      />
      <PageHeader
        title="Warranty & Klaim"
        subtitle="Garansi pekerjaan dan penanganan klaim."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Klaim
            </ButtonLink>
          </>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder="Cari warranty / pelanggan"
      />

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            Detail Klaim (contoh WR-0043)
          </h2>
          <Badge>Sub-rute /admin/warranty/[id]</Badge>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  Warranty
                </p>
                <h3 className="font-mono text-lg font-bold text-ink">
                  WR-0043
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Siti Aminah · dari INV-2200
                </p>
              </div>
              <StatusBadge status={WARRANTY_STATUS.claimed} />
            </div>
            <p className="mb-2 mt-3 text-[11px] font-bold text-ink">
              Alur penanganan klaim
            </p>
            <ol className="space-y-2.5">
              {CLAIM_STAGES.map((stage, i) => {
                const done = i < 1;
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
            <div className="mt-3 flex flex-wrap gap-1.5">
              <ButtonLink href="#" variant="default" size="sm">
                Setujui
              </ButtonLink>
              <ButtonLink href="/admin/work-orders" variant="dark" size="sm">
                Buat WO Klaim
              </ButtonLink>
              <ButtonLink href="#" variant="danger" size="sm">
                Tolak
              </ButtonLink>
            </div>
          </div>

          <RelationPanel>
            <RecordLink
              href="/admin/customers"
              title="Siti Aminah"
              subtitle="Pelanggan"
            />
            <RecordLink
              href="/admin/sales"
              title="INV-2200"
              subtitle="Invoice asal"
            />
            <RecordLink
              href="/admin/work-orders"
              title="WO-1178"
              subtitle="Work order asal"
            />
            <RecordLink
              href="/admin/work-orders"
              title="WO Klaim (baru)"
              subtitle="Dibuat saat klaim disetujui"
            />
          </RelationPanel>
        </div>
        <RelationMap
          nodes={[
            { label: "Invoice/WO" },
            { label: "Warranty", current: true },
            { label: "Klaim" },
            { label: "Work Order" },
          ]}
        />
      </div>
    </>
  );
}
