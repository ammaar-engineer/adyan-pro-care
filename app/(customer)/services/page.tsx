import type { Metadata } from "next";
import { SERVICES } from "@/app/_lib/mock";
import { ServiceCatalog } from "./_components/service-catalog";

export const metadata: Metadata = {
  title: "Katalog Layanan",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5">
      <section className="border-b border-line bg-canvas py-8">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Katalog
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
          Pilih layanan kendaraan Anda
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          Temukan layanan yang tepat, lalu lanjutkan ke booking.
        </p>
      </section>
      <div className="py-6">
        <ServiceCatalog services={SERVICES} />
      </div>
    </div>
  );
}
