import type { Metadata } from "next";
import { ButtonLink } from "@/app/_components/button";
import { Field, Input, Select } from "@/app/_components/field";
import { Tabs } from "@/app/_components/tabs";
import {
  Crumbs,
  PageHeader,
  RelationMap,
  StatCard,
} from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Finance" };

const TX = [
  {
    date: "12 Des",
    desc: "Pembayaran INV-2201",
    account: "Kas",
    source: "Sales",
    amount: "Rp —",
  },
  {
    date: "10 Des",
    desc: "Pembelian oli (PO-0042)",
    account: "Bank",
    source: "Inventory",
    amount: "Rp —",
  },
  {
    date: "08 Des",
    desc: "Operasional harian",
    account: "Kas",
    source: "Manual",
    amount: "Rp —",
  },
];

export default function AdminFinancePage() {
  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Finance" }]}
      />
      <PageHeader
        title="Keuangan"
        subtitle="Akun, transaksi kas, dan pengeluaran."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Desember 2026 ▾
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Transaksi
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Saldo kas" value="Rp —" />
        <StatCard label="Pemasukan" value="Rp —" hint="dari Sales" />
        <StatCard label="Pengeluaran" value="Rp —" hint="termasuk pembelian" />
        <StatCard label="Laba bersih" value="Rp —" hint="dari server" />
      </div>

      <div className="mt-3">
        <Tabs
          tabs={[
            {
              label: "Transaksi Kas",
              content: (
                <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
                  <div>
                    <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                      <table className="w-full text-left text-[10px]">
                        <thead>
                          <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                            <th className="px-2.5 py-2 font-semibold">
                              Tanggal
                            </th>
                            <th className="px-2.5 py-2 font-semibold">
                              Deskripsi
                            </th>
                            <th className="px-2.5 py-2 font-semibold">Akun</th>
                            <th className="px-2.5 py-2 font-semibold">
                              Sumber
                            </th>
                            <th className="px-2.5 py-2 text-right font-semibold">
                              Jumlah
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {TX.map((t) => (
                            <tr
                              key={t.desc}
                              className="border-b border-line last:border-0"
                            >
                              <td className="px-2.5 py-2.5 text-ink-soft">
                                {t.date}
                              </td>
                              <td className="px-2.5 py-2.5 font-semibold text-ink">
                                {t.desc}
                              </td>
                              <td className="px-2.5 py-2.5 text-ink-soft">
                                {t.account}
                              </td>
                              <td className="px-2.5 py-2.5 font-semibold text-primary">
                                {t.source}
                              </td>
                              <td className="px-2.5 py-2.5 text-right text-ink-soft">
                                {t.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2 text-[9px] text-muted">
                      Transaksi dari Sales/Inventory tercatat otomatis; baris
                      manual dibuat lewat form.
                    </p>
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
                    <h3 className="mb-3 text-xs font-bold text-ink">
                      Catat Transaksi
                    </h3>
                    <Field label="Tipe" htmlFor="f-type">
                      <Select id="f-type">
                        <option>Masuk</option>
                        <option>Keluar</option>
                      </Select>
                    </Field>
                    <Field label="Akun" htmlFor="f-acc">
                      <Select id="f-acc">
                        <option>Kas</option>
                        <option>Bank</option>
                      </Select>
                    </Field>
                    <Field label="Jumlah" htmlFor="f-amt">
                      <Input id="f-amt" placeholder="Rp" />
                    </Field>
                    <Field label="Keterangan" htmlFor="f-note">
                      <Input id="f-note" placeholder="Keterangan" />
                    </Field>
                    <div className="flex gap-1.5">
                      <ButtonLink href="#" variant="default" size="sm">
                        Batal
                      </ButtonLink>
                      <ButtonLink href="#" variant="primary" size="sm">
                        Simpan
                      </ButtonLink>
                    </div>
                    <RelationMap
                      nodes={[
                        { label: "Sales" },
                        { label: "Finance", current: true },
                        { label: "Inventory" },
                      ]}
                    />
                  </div>
                </div>
              ),
            },
            {
              label: "Akun",
              content: (
                <p className="text-[11px] text-ink-soft">
                  Daftar akun kas/bank.
                </p>
              ),
            },
            {
              label: "Pengeluaran",
              content: (
                <p className="text-[11px] text-ink-soft">Daftar pengeluaran.</p>
              ),
            },
          ]}
        />
      </div>
    </>
  );
}
