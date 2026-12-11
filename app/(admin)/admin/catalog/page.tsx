import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Field, Input, Select } from "@/app/_components/field";
import { Tabs } from "@/app/_components/tabs";
import { CATALOG } from "@/app/_lib/mock";
import {
  Callout,
  Crumbs,
  PageHeader,
  RelationMap,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Catalog" };

export default function AdminCatalogPage() {
  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Catalog" }]}
      />
      <PageHeader
        title="Katalog"
        subtitle="Layanan, paket, dan harga."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Item Baru
            </ButtonLink>
          </>
        }
      />

      <Tabs
        tabs={[
          {
            label: "Layanan",
            content: (
              <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
                <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                  <table className="w-full text-left text-[10px]">
                    <thead>
                      <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                        <th className="px-2.5 py-2 font-semibold">Layanan</th>
                        <th className="px-2.5 py-2 font-semibold">Kategori</th>
                        <th className="px-2.5 py-2 font-semibold">Harga</th>
                        <th className="px-2.5 py-2 font-semibold">Dipakai</th>
                        <th className="px-2.5 py-2 font-semibold">Status</th>
                        <th className="px-2.5 py-2" />
                      </tr>
                    </thead>
                    <tbody>
                      {CATALOG.map((c) => (
                        <tr
                          key={c.name}
                          className="border-b border-line last:border-0"
                        >
                          <td className="px-2.5 py-2.5 font-semibold text-primary">
                            {c.name}
                          </td>
                          <td className="px-2.5 py-2.5 text-ink-soft">
                            {c.category}
                          </td>
                          <td className="px-2.5 py-2.5 text-ink-soft">
                            {c.price}
                          </td>
                          <td className="px-2.5 py-2.5 text-ink-soft">
                            {c.usage}
                          </td>
                          <td className="px-2.5 py-2.5">
                            <Badge
                              tone={c.status === "Aktif" ? "accent" : "neutral"}
                            >
                              {c.status}
                            </Badge>
                          </td>
                          <td className="px-2.5 py-2.5 text-right font-semibold text-primary">
                            Edit
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="px-2.5 py-2 text-[9px] text-muted">
                    Kolom “Dipakai” menunjukkan item dirujuk oleh
                    booking/quotation/WO/invoice.
                  </p>
                </div>

                <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
                  <h3 className="mb-3 text-xs font-bold text-ink">Form Item</h3>
                  <Field label="Nama layanan" htmlFor="c-name">
                    <Input id="c-name" placeholder="Nama layanan" />
                  </Field>
                  <Field label="Kategori" htmlFor="c-cat">
                    <Select id="c-cat">
                      <option>Perawatan rutin</option>
                      <option>Perbaikan</option>
                      <option>Paket</option>
                    </Select>
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Harga" htmlFor="c-price">
                      <Input id="c-price" placeholder="Rp" />
                    </Field>
                    <Field label="Durasi" htmlFor="c-dur">
                      <Input id="c-dur" placeholder="menit" />
                    </Field>
                  </div>
                  <Field label="Status" htmlFor="c-status">
                    <Select id="c-status">
                      <option>Aktif</option>
                      <option>Draft</option>
                    </Select>
                  </Field>
                  <Callout>
                    Perubahan harga memengaruhi quotation/invoice baru; kontrak
                    lama tidak diubah.
                  </Callout>
                  <div className="mt-3 flex gap-1.5">
                    <ButtonLink href="#" variant="default" size="sm">
                      Batal
                    </ButtonLink>
                    <ButtonLink href="#" variant="primary" size="sm">
                      Simpan
                    </ButtonLink>
                  </div>
                </div>
              </div>
            ),
          },
          {
            label: "Paket",
            content: (
              <p className="text-[11px] text-ink-soft">
                Daftar paket (contoh).
              </p>
            ),
          },
          {
            label: "Harga",
            content: (
              <p className="text-[11px] text-ink-soft">
                Matriks harga per layanan/kendaraan.
              </p>
            ),
          },
        ]}
      />

      <RelationMap
        nodes={[
          { label: "Catalog item", current: true },
          { label: "Booking" },
          { label: "Quotation" },
          { label: "Work Order" },
          { label: "Invoice" },
        ]}
      />
    </>
  );
}
