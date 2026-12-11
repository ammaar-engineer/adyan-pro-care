import { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { IconCheck, IconLock } from "@/app/_components/icons";
import { SAMPLE_BOOKING } from "@/app/_lib/mock";
import { PRICE_PLACEHOLDER } from "@/app/_lib/utils";
import { ConfirmationAnimation } from "./confirmation-anim";

export const metadata: Metadata = { title: "Konfirmasi Booking" };

const NEXT_STEPS = [
  {
    n: "1",
    title: "Datang tepat waktu",
    desc: "Tunjukkan nomor referensi di resepsionis.",
  },
  {
    n: "2",
    title: "Serahkan kendaraan",
    desc: "Teknisi memeriksa dan memulai pengerjaan.",
  },
  {
    n: "3",
    title: "Pantau & ambil",
    desc: "Lacak progres, lalu ambil saat siap.",
  },
];

async function ConfirmationContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const booking = SAMPLE_BOOKING;

  return (
    <ConfirmationAnimation>
      <div className="mx-auto w-full max-w-2xl px-5 py-10">
        {/* Status */}
        <div className="text-center">
          <div
            data-confirm-icon
            className="mx-auto grid size-14 place-items-center rounded-full border-2 border-primary text-primary"
          >
            <IconCheck size={26} />
          </div>
          <h1
            data-confirm
            className="mt-4 text-2xl font-bold tracking-tight text-ink"
          >
            Booking berhasil dibuat
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            Kami telah mengirim detail ke WhatsApp Anda.
          </p>
        </div>

        {/* Referensi */}
        <div
          data-confirm
          className="mt-5 rounded-[var(--radius-card)] border border-line bg-canvas p-5 text-center"
        >
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">
            Nomor Referensi
          </p>
          <p className="mt-1.5 font-mono text-xl font-extrabold tracking-wider text-ink">
            {reference}
          </p>
          <p className="mt-1.5 text-[10px] text-muted">
            Simpan nomor ini. Jangan bagikan tautan/referensi ke orang lain.
          </p>
        </div>

        {/* Ringkasan */}
        <div
          data-confirm
          className="mt-4 rounded-[var(--radius-card)] border border-line bg-surface p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">Ringkasan Booking</h2>
            <Badge tone="accent">Terkonfirmasi</Badge>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <dt className="text-muted">Layanan</dt>
            <dd className="text-right font-semibold text-ink">
              {booking.service}
            </dd>
            <dt className="text-muted">Kendaraan</dt>
            <dd className="text-right font-semibold text-ink">
              {booking.vehicle} · {booking.plate}
            </dd>
            <dt className="text-muted">Jadwal</dt>
            <dd className="text-right font-semibold text-ink">
              {booking.schedule}
            </dd>
            <dt className="text-muted">Lokasi</dt>
            <dd className="text-right font-semibold text-ink">
              {booking.branch}
            </dd>
            <dt className="text-muted">Nama</dt>
            <dd className="text-right font-semibold text-ink">
              {booking.customer}
            </dd>
          </dl>
          <div className="my-3 h-px bg-line" />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">Estimasi biaya</span>
            <span className="text-sm font-bold text-ink">
              {PRICE_PLACEHOLDER}
            </span>
          </div>
        </div>

        {/* Langkah berikutnya */}
        <div
          data-confirm
          className="mt-4 rounded-[var(--radius-card)] border border-line bg-surface p-4"
        >
          <h2 className="mb-3 text-sm font-bold text-ink">
            Langkah berikutnya
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {NEXT_STEPS.map((s) => (
              <div key={s.n}>
                <span className="inline-flex rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">
                  {s.n}
                </span>
                <p className="mt-1.5 text-xs font-semibold text-ink">
                  {s.title}
                </p>
                <p className="mt-0.5 text-[10px] text-ink-soft">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div data-confirm className="mt-5 flex flex-col gap-2 sm:flex-row">
          <ButtonLink
            href={`/tracking/${reference}`}
            variant="primary"
            className="flex-1"
          >
            Lacak Status Booking
          </ButtonLink>
          <ButtonLink href="#" variant="default" className="flex-1">
            Tambah ke Kalender
          </ButtonLink>
        </div>

        {/* Security note */}
        <div
          data-confirm
          className="mt-5 flex items-start justify-between gap-3 rounded-[var(--radius-card)] border border-dashed border-line-strong bg-canvas p-4"
        >
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
              <IconLock size={14} /> Keamanan data
            </p>
            <p className="mt-1 text-[10px] text-ink-soft">
              Halaman ini hanya menampilkan data yang diperlukan. Reference
              bukan bukti otorisasi penuh.
            </p>
          </div>
          <Badge tone="warn">Akses terbatas</Badge>
        </div>
      </div>
    </ConfirmationAnimation>
  );
}

export default function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ConfirmationContent params={params} />
    </Suspense>
  );
}
