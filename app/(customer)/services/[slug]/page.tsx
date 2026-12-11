import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { IconCheck, IconClock } from "@/app/_components/icons";
import { Reveal } from "@/app/_components/reveal";
import { Tabs } from "@/app/_components/tabs";
import { getService, SERVICES } from "@/app/_lib/mock";
import { PRICE_PLACEHOLDER } from "@/app/_lib/utils";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return { title: service ? service.name : "Layanan" };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-6">
      <nav className="mb-4 text-xs text-ink-soft" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">
          Beranda
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/services" className="hover:text-ink">
          Layanan
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-ink">{service.name}</span>
      </nav>

      <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
        {/* Galeri */}
        <div className="min-w-0 flex-1">
          <div className="grid min-h-[260px] place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-[repeating-linear-gradient(45deg,transparent_0_9px,rgba(120,113,108,.08)_9px_10px)] text-xs text-muted">
            Gambar utama layanan
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2.5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="grid h-14 place-items-center rounded-md border border-dashed border-line-strong bg-canvas text-[11px] text-muted"
              >
                {n}
              </div>
            ))}
          </div>
        </div>

        {/* Ringkasan + CTA */}
        <div className="w-full lg:sticky lg:top-20 lg:w-[360px]">
          <Badge tone="accent">{service.category}</Badge>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink">
            {service.name}
          </h1>
          <p className="mt-2 text-sm text-ink-soft">{service.summary}</p>

          <div className="mt-4 rounded-[var(--radius-card)] border border-line bg-canvas p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted">Mulai dari</p>
                <p className="text-xl font-extrabold text-ink">
                  {PRICE_PLACEHOLDER}{" "}
                  <span className="text-xs font-medium text-muted">
                    / konfirmasi
                  </span>
                </p>
              </div>
              <Badge>
                <IconClock size={12} className="mr-1" /> {service.duration}
              </Badge>
            </div>
            <p className="mt-2 text-[10px] text-muted">
              Harga final ditentukan backend setelah konfirmasi
              layanan/kendaraan.
            </p>
          </div>

          <ButtonLink
            href={`/booking?service=${service.slug}`}
            variant="primary"
            className="mt-4 w-full"
          >
            Booking Layanan Ini
          </ButtonLink>
          <ButtonLink href="#" variant="default" className="mt-2 w-full">
            Tanya via WhatsApp
          </ButtonLink>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-[var(--radius-card)] border border-line bg-surface p-4 text-xs">
            <dt className="text-muted">Durasi</dt>
            <dd className="text-right font-semibold text-ink">
              {service.duration}
            </dd>
            <dt className="text-muted">Kendaraan</dt>
            <dd className="text-right font-semibold text-ink">Semua tipe</dd>
            <dt className="text-muted">Garansi</dt>
            <dd className="text-right font-semibold text-ink">30 hari</dd>
          </dl>
        </div>
      </div>

      {/* Konten bertab */}
      <div className="mt-8 border-t border-line pt-6">
        <Tabs
          tabs={[
            {
              label: "Deskripsi",
              content: (
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-ink">Manfaat</h3>
                    <ul className="space-y-2">
                      {service.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-ink-soft"
                        >
                          <IconCheck
                            size={15}
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-ink">
                      Cakupan pekerjaan
                    </h3>
                    <ul className="space-y-1.5 text-xs text-ink-soft">
                      {service.scope.map((s) => (
                        <li key={s} className="border-b border-line pb-1.5">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            },
            {
              label: "Cakupan Pekerjaan",
              content: (
                <ul className="space-y-1.5 text-xs text-ink-soft">
                  {service.scope.map((s) => (
                    <li key={s} className="border-b border-line pb-1.5">
                      {s}
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              label: "Harga & Paket",
              content: (
                <p className="text-xs text-ink-soft">
                  Harga dan paket final ditampilkan dari backend saat
                  konfirmasi. Nilai di sini bersifat estimasi dan dapat berubah.
                </p>
              ),
            },
            {
              label: "FAQ",
              content: (
                <div className="space-y-2 text-xs text-ink-soft">
                  <p className="border-b border-line pb-2">
                    Berapa lama pengerjaan? {service.duration}.
                  </p>
                  <p className="border-b border-line pb-2">
                    Apakah perlu booking? Disarankan agar slot terjaga.
                  </p>
                  <p>Apakah ada garansi? Ya, garansi pekerjaan 30 hari.</p>
                </div>
              ),
            },
          ]}
        />
      </div>

      {/* Paket terkait */}
      <div className="mt-8 border-t border-line pt-6">
        <h2 className="mb-3 text-sm font-bold text-ink">Layanan terkait</h2>
        <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/services/${r.slug}`}
              data-reveal
              className="flex items-center justify-between rounded-[var(--radius-card)] border border-line bg-surface p-4 hover:border-line-strong"
            >
              <div>
                <p className="text-sm font-semibold text-ink">{r.name}</p>
                <p className="text-[11px] text-ink-soft">{r.category}</p>
              </div>
              <span className="text-primary">→</span>
            </Link>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
