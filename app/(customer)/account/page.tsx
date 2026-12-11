import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { Field, Input } from "@/app/_components/field";

export const metadata: Metadata = { title: "Profil" };

export default function AccountProfilePage() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            Akun
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
            Profil Saya
          </h1>
        </div>
        <Badge tone="accent">Aktif</Badge>
      </div>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-fill text-sm font-bold text-ink">
            BS
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Budi Santoso</p>
            <p className="text-[11px] text-ink-soft">Pelanggan sejak 2024</p>
          </div>
        </div>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field label="Nama lengkap" htmlFor="p-name">
            <Input id="p-name" defaultValue="Budi Santoso" />
          </Field>
          <Field label="Nomor WhatsApp" htmlFor="p-phone">
            <Input id="p-phone" defaultValue="0812••••0092" />
          </Field>
          <Field label="Email" htmlFor="p-email">
            <Input id="p-email" type="email" defaultValue="budi@example.com" />
          </Field>
          <Field label="Kota" htmlFor="p-city">
            <Input id="p-city" defaultValue="Jakarta" />
          </Field>
        </div>
        <Button variant="primary" size="sm">
          Simpan Perubahan
        </Button>
      </div>
    </div>
  );
}
