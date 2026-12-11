import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { IconLogout } from "@/app/_components/icons";

export const metadata: Metadata = { title: "Profil" };

export default function EmployeeProfilePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-ink">Profil</h1>

      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-fill text-base font-bold text-ink">
            RH
          </span>
          <div>
            <p className="text-sm font-bold text-ink">Rudi Hartono</p>
            <p className="text-[11px] text-ink-soft">Teknisi · EMP-0031</p>
          </div>
          <Badge tone="accent" className="ml-auto">
            Aktif
          </Badge>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-[11px]">
          <dt className="text-muted">Telepon</dt>
          <dd className="text-right font-semibold text-ink">0812••••0031</dd>
          <dt className="text-muted">Cabang</dt>
          <dd className="text-right font-semibold text-ink">Cabang Utama</dd>
          <dt className="text-muted">Bergabung</dt>
          <dd className="text-right font-semibold text-ink">2023</dd>
        </dl>
      </div>

      <Button variant="danger" className="w-full">
        <IconLogout size={15} /> Keluar
      </Button>
    </div>
  );
}
