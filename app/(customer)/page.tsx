import Link from "next/link";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import {
  IconArrowRight,
  IconCar,
  IconCheck,
  IconClock,
} from "@/app/_components/icons";
import { Reveal } from "@/app/_components/reveal";
import { SERVICES } from "@/app/_lib/mock";
import {
  CategoryCardsAnimation,
  HomePageAnimation,
  StatsAnimation,
  StatsReveal,
  StepsAnimation,
} from "./_components/home-animations";

const CATEGORIES = [
  {
    name: "Perawatan rutin",
    desc: "Ganti oli, servis berkala",
    icon: IconClock,
  },
  { name: "Perbaikan", desc: "AC, mesin, kelistrikan", icon: IconCar },
  { name: "Paket hemat", desc: "Hemat dengan satu kunjungan", icon: IconCheck },
  { name: "Cek menyeluruh", desc: "Diagnosis 20 titik", icon: IconCheck },
];

const STEPS = [
  {
    n: "01",
    title: "Pilih layanan",
    desc: "Temukan layanan yang Anda butuhkan.",
  },
  {
    n: "02",
    title: "Tentukan jadwal",
    desc: "Pilih slot kedatangan yang tersedia.",
  },
  {
    n: "03",
    title: "Datang & serahkan",
    desc: "Teknisi menangani kendaraan Anda.",
  },
  {
    n: "04",
    title: "Pantau & ambil",
    desc: "Lacak progres lalu ambil kendaraan.",
  },
];

export default function CustomerHomePage() {
  const featured = SERVICES.slice(0, 3);

  return (
    <HomePageAnimation>
      <>
        {/* Hero */}
        <section className="border-b border-line bg-canvas">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-[1.15fr_0.85fr] md:py-14">
            <div>
              <p
                data-hero
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft"
              >
                Perawatan kendaraan terpercaya
              </p>
              <h1
                data-hero
                className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-ink md:text-[40px]"
              >
                Servis kendaraan tanpa ribet, dari booking sampai selesai.
              </h1>
              <p data-hero className="mt-4 max-w-xl text-sm text-ink-soft">
                Booking online, pantau progres secara transparan, dan nikmati
                layanan oleh teknisi bersertifikat.
              </p>
              <div data-hero className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/booking" variant="primary">
                  Booking Sekarang
                </ButtonLink>
                <ButtonLink href="/services" variant="default">
                  Lihat Layanan
                </ButtonLink>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge data-hero-badge>Garansi resmi</Badge>
                <Badge data-hero-badge>Teknisi bersertifikat</Badge>
                <Badge data-hero-badge>Harga transparan</Badge>
              </div>
            </div>
            <div
              data-hero-illustration
              className="grid min-h-[220px] place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-[repeating-linear-gradient(45deg,transparent_0_9px,rgba(120,113,108,.08)_9px_10px)] text-xs text-muted"
            >
              Ilustrasi kendaraan
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-5">
          {/* Kategori */}
          <section className="border-t border-line py-8 first:border-t-0">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-base font-bold text-ink">Layanan Kami</h2>
              <Link
                href="/services"
                className="text-xs font-semibold text-primary"
              >
                Lihat semua →
              </Link>
            </div>
            <CategoryCardsAnimation>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.name}
                    href="/services"
                    data-category-card
                    className="rounded-[var(--radius-card)] border border-line bg-surface p-4 transition-colors hover:border-line-strong"
                  >
                    <span
                      data-category-icon
                      className="grid size-9 place-items-center rounded-md bg-fill text-ink-soft"
                    >
                      <c.icon size={18} />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-ink">
                      {c.name}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-soft">{c.desc}</p>
                  </Link>
                ))}
              </div>
            </CategoryCardsAnimation>
          </section>

          {/* Paket unggulan */}
          <section className="border-t border-line py-8">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-base font-bold text-ink">Paket Unggulan</h2>
              <Link
                href="/services"
                className="text-xs font-semibold text-primary"
              >
                Semua paket →
              </Link>
            </div>
            <Reveal className="grid gap-4 md:grid-cols-3">
              {featured.map((s, i) => (
                <div
                  key={s.slug}
                  data-reveal
                  className="rounded-[var(--radius-card)] border border-line bg-surface p-4"
                >
                  <div className="mb-3 grid min-h-[110px] place-items-center rounded-md border border-dashed border-line-strong bg-canvas text-[11px] text-muted">
                    Foto paket
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">{s.name}</p>
                    {i === 0 ? <Badge tone="accent">Populer</Badge> : null}
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-ink-soft">
                    {s.summary}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
                    <IconClock size={13} /> {s.duration}
                  </div>
                  <ButtonLink
                    href={`/services/${s.slug}`}
                    variant="default"
                    className="mt-4 w-full"
                  >
                    Pilih Paket
                  </ButtonLink>
                </div>
              ))}
            </Reveal>
          </section>

          {/* Cara kerja */}
          <section className="border-t border-line py-8">
            <h2 className="mb-4 text-base font-bold text-ink">
              Bagaimana Cara Kerjanya
            </h2>
            <StepsAnimation>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                {STEPS.map((s) => (
                  <div key={s.n} data-step>
                    <span className="inline-flex rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">
                      {s.n}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-ink">
                      {s.title}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-soft">{s.desc}</p>
                  </div>
                ))}
              </div>
            </StepsAnimation>
          </section>

          {/* Bukti kepercayaan */}
          <section className="border-t border-line py-8">
            <StatsReveal>
              <StatsAnimation
                stats={[
                  ["12.000+", "Kendaraan dilayani"],
                  ["4.8/5", "Rating pelanggan"],
                  ["30 hari", "Garansi pekerjaan"],
                ]}
              />
            </StatsReveal>
          </section>

          {/* CTA penutup */}
          <section className="border-t border-line py-8">
            <Reveal>
              <div
                data-reveal
                className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-canvas p-5"
              >
                <div className="max-w-md">
                  <p className="text-base font-bold text-ink">
                    Siap merawat kendaraan Anda?
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Booking dalam hitungan menit, tanpa perlu membuat akun.
                  </p>
                </div>
                <ButtonLink href="/booking" variant="primary">
                  Booking Sekarang <IconArrowRight size={15} />
                </ButtonLink>
              </div>
            </Reveal>
          </section>
        </div>
      </>
    </HomePageAnimation>
  );
}
