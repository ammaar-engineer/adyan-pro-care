import type { Metadata } from "next";
import { Badge, StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { INVOICES } from "@/app/_lib/mock";
import { INVOICE_STATUS } from "@/app/_lib/status";
import {
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
  RelationPanel,
} from "../../_components/admin-ui";
import { type Column, DataTable, type Row } from "../../_components/data-table";

export const metadata: Metadata = { title: "Sales" };

export default function AdminSalesPage() {
  const columns: Column[] = [
    { key: "id", label: "Invoice", sortable: true },
    { key: "customer", label: "Pelanggan", sortable: true },
    { key: "source", label: "Sumber" },
    { key: "total", label: "Total", align: "right" },
    { key: "due", label: "Jatuh tempo" },
    { key: "status", label: "Status" },
    { key: "action", label: "Aksi", align: "right" },
  ];

  const rows: Row[] = INVOICES.map((inv) => ({
    id: inv.id,
    searchText: `${inv.id} ${inv.customer} ${inv.source}`,
    sortValues: { id: inv.id, customer: inv.customer },
    cells: {
      id: (
        <span className="font-mono font-semibold text-primary">{inv.id}</span>
      ),
      customer: <span className="font-semibold text-ink">{inv.customer}</span>,
      source: inv.source,
      total: inv.total,
      due: inv.due,
      status: <StatusBadge status={INVOICE_STATUS[inv.status]} />,
      action: <span className="font-semibold text-primary">Buka</span>,
    },
  }));

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Sales" }]}
      />
      <PageHeader
        title="Invoice & Pembayaran"
        subtitle="Kelola tagihan dan status pembayaran."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Invoice
            </ButtonLink>
          </>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder="Cari invoice / pelanggan"
      />

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            Detail Invoice (contoh INV-2200)
          </h2>
          <Badge>Sub-rute /admin/sales/[id]</Badge>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  Invoice
                </p>
                <h3 className="font-mono text-lg font-bold text-ink">
                  INV-2200
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Siti Aminah · dari WO-1178
                </p>
              </div>
              <StatusBadge status={INVOICE_STATUS.unpaid} />
            </div>
            <div className="mt-3 overflow-x-auto rounded-md border border-line">
              <table className="w-full text-left text-[10px]">
                <thead>
                  <tr className="border-b border-line bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                    <th className="px-2 py-1.5 font-semibold">Item</th>
                    <th className="px-2 py-1.5 font-semibold">Qty</th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <td className="px-2 py-2">Jasa servis AC</td>
                    <td className="px-2 py-2">1</td>
                    <td className="px-2 py-2 text-right">Rp —</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="px-2 py-2">Freon R134a</td>
                    <td className="px-2 py-2">2</td>
                    <td className="px-2 py-2 text-right">Rp —</td>
                  </tr>
                  <tr>
                    <td
                      className="px-2 py-2 text-right font-bold text-ink"
                      colSpan={2}
                    >
                      Total (dari server)
                    </td>
                    <td className="px-2 py-2 text-right font-bold text-ink">
                      Rp —
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mb-1.5 mt-3 text-[11px] font-bold text-ink">
              Pembayaran
            </p>
            <RecordLink
              href="/admin/finance"
              title="Belum ada pembayaran"
              subtitle="Tercatat otomatis ke Finance saat dibayar"
              trailing={<Badge>—</Badge>}
            />
            <div className="mt-3 flex gap-1.5">
              <ButtonLink href="/admin/finance" variant="primary" size="sm">
                Catat Pembayaran
              </ButtonLink>
              <ButtonLink href="#" variant="default" size="sm">
                Kirim Ulang
              </ButtonLink>
            </div>
          </div>

          <RelationPanel>
            <RecordLink
              href="/admin/work-orders"
              title="WO-1178"
              subtitle="Work order asal"
            />
            <RecordLink
              href="/admin/bookings"
              title="BK-1A2B"
              subtitle="Booking asal"
            />
            <RecordLink
              href="/admin/customers"
              title="Siti Aminah"
              subtitle="Pelanggan"
            />
            <RecordLink
              href="/admin/finance"
              title="Kas masuk"
              subtitle="Finance · setelah dibayar"
            />
          </RelationPanel>
        </div>
        <RelationMap
          nodes={[
            { label: "WO" },
            { label: "Invoice", current: true },
            { label: "Payment" },
            { label: "Finance" },
          ]}
        />
      </div>
    </>
  );
}
