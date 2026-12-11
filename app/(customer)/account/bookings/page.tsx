import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import {
  ACCOUNT_BOOKINGS,
  ACCOUNT_INVOICES,
  ACCOUNT_WARRANTIES,
} from "@/app/_lib/mock";
import {
  BOOKING_STATUS,
  INVOICE_STATUS,
  WARRANTY_STATUS,
} from "@/app/_lib/status";

export const metadata: Metadata = { title: "Booking Saya" };

export default function AccountBookingsPage() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            Akun
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
            Booking Saya
          </h1>
        </div>
        <ButtonLink href="/booking" variant="primary" size="sm">
          Booking Baru
        </ButtonLink>
      </div>

      {/* Ringkasan */}
      <div className="mb-4 grid grid-cols-3 gap-3">
        {[
          ["Booking aktif", "1"],
          ["Selesai", "6"],
          ["Invoice belum bayar", "0"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-[var(--radius-card)] border border-line bg-surface p-3"
          >
            <p className="text-[10px] text-muted">{label}</p>
            <p className="text-xl font-extrabold text-ink">{value}</p>
          </div>
        ))}
      </div>

      {/* Tabel booking */}
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
        <div className="flex gap-1 overflow-auto border-b border-line px-3">
          {["Semua", "Aktif", "Selesai", "Dibatalkan"].map((t, i) => (
            <span
              key={t}
              className={
                i === 0
                  ? "-mb-px border-b-2 border-primary px-3 py-2.5 text-[11px] font-bold text-ink"
                  : "-mb-px border-b-2 border-transparent px-3 py-2.5 text-[11px] text-ink-soft"
              }
            >
              {t}
            </span>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line-strong bg-canvas text-[9px] uppercase tracking-wide text-ink-soft">
                <th className="px-3 py-2 font-semibold">Referensi</th>
                <th className="px-3 py-2 font-semibold">Layanan</th>
                <th className="px-3 py-2 font-semibold">Kendaraan</th>
                <th className="px-3 py-2 font-semibold">Jadwal</th>
                <th className="px-3 py-2 font-semibold">Status</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {ACCOUNT_BOOKINGS.map((b) => (
                <tr
                  key={b.reference}
                  className="border-b border-line last:border-0"
                >
                  <td className="px-3 py-2.5 font-mono text-ink">
                    {b.reference}
                  </td>
                  <td className="px-3 py-2.5 text-ink-soft">{b.service}</td>
                  <td className="px-3 py-2.5 text-ink-soft">{b.vehicle}</td>
                  <td className="px-3 py-2.5 text-ink-soft">{b.schedule}</td>
                  <td className="px-3 py-2.5">
                    <StatusBadge status={BOOKING_STATUS[b.status]} />
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Link
                      href={`/tracking/${b.reference}`}
                      className="font-semibold text-primary"
                    >
                      {b.status === "done" ? "Detail" : "Lacak"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice & warranty ringkas */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold text-ink">Invoice terbaru</h2>
            <Link
              href="/account/invoices"
              className="text-[11px] font-semibold text-primary"
            >
              Semua
            </Link>
          </div>
          <ul className="space-y-2">
            {ACCOUNT_INVOICES.map((inv) => (
              <li
                key={inv.id}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-ink-soft">{inv.id}</span>
                <StatusBadge status={INVOICE_STATUS[inv.status]} />
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold text-ink">Warranty aktif</h2>
            <Link
              href="/account/warranty"
              className="text-[11px] font-semibold text-primary"
            >
              Semua
            </Link>
          </div>
          <ul className="space-y-2">
            {ACCOUNT_WARRANTIES.map((w) => (
              <li
                key={w.label}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-ink-soft">{w.label}</span>
                <StatusBadge status={WARRANTY_STATUS[w.status]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
