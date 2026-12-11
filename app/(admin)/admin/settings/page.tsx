import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Field, Input, Select } from "@/app/_components/field";
import { IconCheck } from "@/app/_components/icons";
import { Callout, Crumbs, PageHeader } from "../../_components/admin-ui";

export const metadata: Metadata = { title: "Settings" };

const MATRIX = [
  {
    module: "Bookings",
    admin: true,
    kasir: true,
    teknisi: false,
    finance: false,
  },
  {
    module: "Work Orders",
    admin: true,
    kasir: false,
    teknisi: true,
    finance: false,
  },
  { module: "Sales", admin: true, kasir: true, teknisi: false, finance: true },
  {
    module: "Finance",
    admin: true,
    kasir: false,
    teknisi: false,
    finance: true,
  },
  { module: "HR", admin: true, kasir: false, teknisi: false, finance: false },
  {
    module: "Settings",
    admin: true,
    kasir: false,
    teknisi: false,
    finance: false,
  },
];

function Check({ on }: { on: boolean }) {
  return on ? (
    <Badge tone="accent">
      <IconCheck size={11} />
    </Badge>
  ) : (
    <Badge>—</Badge>
  );
}

export default function AdminSettingsPage() {
  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]}
      />
      <PageHeader
        title="Pengaturan"
        subtitle="Konfigurasi sistem dan hak akses."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Batal
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              Simpan
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-3 lg:grid-cols-[220px_1fr]">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-2.5">
          <nav className="space-y-0.5">
            {["Umum", "Role & Permission", "Notifikasi", "Integrasi"].map(
              (t, i) => (
                <span
                  key={t}
                  className={
                    i === 0
                      ? "block rounded-md bg-fill px-2.5 py-2 text-[11px] font-bold text-ink"
                      : "block rounded-md px-2.5 py-2 text-[11px] text-ink-soft"
                  }
                >
                  {t}
                </span>
              ),
            )}
          </nav>
          <Callout>
            Permission di sini mengatur visibilitas nav &amp; aksi; backend
            tetap otoritatif.
          </Callout>
        </div>

        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <h2 className="mb-3 text-xs font-bold text-ink">
            Role &amp; Permission Matrix
          </h2>
          <div className="overflow-x-auto rounded-md border border-line">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="border-b border-line bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
                  <th className="px-2.5 py-2 font-semibold">Modul</th>
                  <th className="px-2.5 py-2 text-center font-semibold">
                    Admin
                  </th>
                  <th className="px-2.5 py-2 text-center font-semibold">
                    Kasir
                  </th>
                  <th className="px-2.5 py-2 text-center font-semibold">
                    Teknisi
                  </th>
                  <th className="px-2.5 py-2 text-center font-semibold">
                    Finance
                  </th>
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((r) => (
                  <tr
                    key={r.module}
                    className="border-b border-line last:border-0"
                  >
                    <td className="px-2.5 py-2.5 font-semibold text-ink">
                      {r.module}
                    </td>
                    <td className="px-2.5 py-2.5 text-center">
                      <Check on={r.admin} />
                    </td>
                    <td className="px-2.5 py-2.5 text-center">
                      <Check on={r.kasir} />
                    </td>
                    <td className="px-2.5 py-2.5 text-center">
                      <Check on={r.teknisi} />
                    </td>
                    <td className="px-2.5 py-2.5 text-center">
                      <Check on={r.finance} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[9px] text-muted">
            Matriks final masih keputusan terbuka (lihat PRD §6). Ini contoh
            struktur.
          </p>

          <h2 className="mb-2 mt-4 text-xs font-bold text-ink">
            Pengaturan umum
          </h2>
          <div className="grid gap-x-3 sm:grid-cols-2">
            <Field label="Nama bisnis" htmlFor="s-name">
              <Input id="s-name" defaultValue="AdyanPro Care" />
            </Field>
            <Field label="Timezone" htmlFor="s-tz">
              <Select id="s-tz">
                <option>Asia/Jakarta (WIB)</option>
                <option>Asia/Makassar (WITA)</option>
              </Select>
            </Field>
            <Field label="Mata uang" htmlFor="s-cur">
              <Input id="s-cur" defaultValue="IDR" />
            </Field>
            <Field label="Format tanggal" htmlFor="s-fmt">
              <Select id="s-fmt">
                <option>DD MMM YYYY</option>
                <option>YYYY-MM-DD</option>
              </Select>
            </Field>
          </div>
        </div>
      </div>
    </>
  );
}
