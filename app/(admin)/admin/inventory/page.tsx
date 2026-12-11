import type { Metadata } from "next";
import { StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Tabs } from "@/app/_components/tabs";
import { MATERIALS } from "@/app/_lib/mock";
import { STOCK_STATUS } from "@/app/_lib/status";
import {
  Callout,
  Crumbs,
  PageHeader,
  RelationMap,
  StatCard,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Inventory" };

export default function AdminInventoryPage() {
  const selected = MATERIALS[0];

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Inventory" }]}
      />
      <PageHeader
        title="Material & Stock Ledger"
        subtitle="Stok material dan pergerakan keluar-masuk."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Material
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total SKU" value="64" />
        <StatCard label="Stok rendah" value="4" hint="perlu restock" />
        <StatCard label="Nilai stok" value="Rp —" hint="dari server" />
        <StatCard label="Masuk bulan ini" value="18" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                <th className="px-2.5 py-2 font-semibold">Material</th>
                <th className="px-2.5 py-2 font-semibold">SKU</th>
                <th className="px-2.5 py-2 font-semibold">Stok</th>
                <th className="px-2.5 py-2 font-semibold">Min</th>
                <th className="px-2.5 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {MATERIALS.map((m) => (
                <tr key={m.sku} className="border-b border-line last:border-0">
                  <td className="px-2.5 py-2.5 font-semibold text-primary">
                    {m.name}
                  </td>
                  <td className="px-2.5 py-2.5 font-mono text-ink-soft">
                    {m.sku}
                  </td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{m.stock}</td>
                  <td className="px-2.5 py-2.5 text-ink-soft">{m.min}</td>
                  <td className="px-2.5 py-2.5">
                    <StatusBadge status={STOCK_STATUS[m.status]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                {selected.sku}
              </p>
              <h3 className="text-base font-bold text-ink">{selected.name}</h3>
              <p className="text-[11px] text-ink-soft">
                Stok: {selected.stock} · Min: {selected.min}
              </p>
            </div>
            <StatusBadge status={STOCK_STATUS[selected.status]} />
          </div>
          <div className="mt-3">
            <Tabs
              tabs={[
                {
                  label: "Stock Ledger",
                  content: (
                    <div className="overflow-x-auto rounded-md border border-line">
                      <table className="w-full text-left text-[10px]">
                        <thead>
                          <tr className="border-b border-line bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                            <th className="px-2 py-1.5 font-semibold">
                              Tanggal
                            </th>
                            <th className="px-2 py-1.5 font-semibold">Tipe</th>
                            <th className="px-2 py-1.5 font-semibold">Qty</th>
                            <th className="px-2 py-1.5 font-semibold">Ref</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-line">
                            <td className="px-2 py-2">12 Des</td>
                            <td className="px-2 py-2">Keluar</td>
                            <td className="px-2 py-2">-4</td>
                            <td className="px-2 py-2 font-semibold text-primary">
                              WO-1180
                            </td>
                          </tr>
                          <tr className="border-b border-line">
                            <td className="px-2 py-2">10 Des</td>
                            <td className="px-2 py-2">Masuk</td>
                            <td className="px-2 py-2">+20</td>
                            <td className="px-2 py-2 font-semibold text-primary">
                              PO-0042
                            </td>
                          </tr>
                          <tr>
                            <td className="px-2 py-2">08 Des</td>
                            <td className="px-2 py-2">Keluar</td>
                            <td className="px-2 py-2">-4</td>
                            <td className="px-2 py-2 font-semibold text-primary">
                              WO-1170
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ),
                },
                {
                  label: "Pemakaian",
                  content: (
                    <p className="text-[11px] text-ink-soft">
                      Dipakai di WO-1180, WO-1170.
                    </p>
                  ),
                },
              ]}
            />
          </div>
          <Callout>
            Pergerakan “Masuk” menaut ke pembelian di Finance; “Keluar” menaut
            ke Work Order.
          </Callout>
          <RelationMap
            nodes={[
              { label: "Material", current: true },
              { label: "Work Order" },
              { label: "Finance (PO)" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
