import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Card } from "@/app/_components/card";
import { IconCar } from "@/app/_components/icons";
import { ACCOUNT_VEHICLES } from "@/app/_lib/mock";

export const metadata: Metadata = { title: "Kendaraan" };

export default function AccountVehiclesPage() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            Akun
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
            Kendaraan Saya
          </h1>
        </div>
        <ButtonLink href="#" variant="default" size="sm">
          + Tambah
        </ButtonLink>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {ACCOUNT_VEHICLES.map((v) => (
          <Card key={v.plate} className="p-4">
            <div className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-md bg-fill text-ink-soft">
                <IconCar size={18} />
              </span>
              <Badge tone="accent">Aktif</Badge>
            </div>
            <p className="mt-3 text-sm font-semibold text-ink">{v.name}</p>
            <p className="font-mono text-xs text-ink-soft">{v.plate}</p>
            <dl className="mt-3 grid grid-cols-2 gap-y-1 text-[11px]">
              <dt className="text-muted">Tahun</dt>
              <dd className="text-right font-semibold text-ink">{v.year}</dd>
              <dt className="text-muted">Servis terakhir</dt>
              <dd className="text-right font-semibold text-ink">
                {v.lastService}
              </dd>
            </dl>
          </Card>
        ))}
      </div>
    </div>
  );
}
