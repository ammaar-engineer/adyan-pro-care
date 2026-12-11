import type { Metadata } from "next";
import Link from "next/link";
import { Badge, StatusBadge } from "@/app/_components/badge";
import { ButtonLink } from "@/app/_components/button";
import { Tabs } from "@/app/_components/tabs";
import { BOOKINGS } from "@/app/_lib/mock";
import { BOOKING_STATUS } from "@/app/_lib/status";
import {
  Callout,
  Crumbs,
  PageHeader,
  RecordLink,
  RelationMap,
  RelationPanel,
} from "../../_components/admin-ui";
import { type Column, DataTable, type Row } from "../../_components/data-table";

export const metadata: Metadata = { title: "Bookings" };

export default function AdminBookingsPage() {
  const columns: Column[] = [
    { key: "ref", label: "Referensi", sortable: true },
    { key: "customer", label: "Pelanggan", sortable: true },
    { key: "vehicle", label: "Kendaraan" },
    { key: "service", label: "Layanan" },
    { key: "schedule", label: "Jadwal" },
    { key: "status", label: "Status" },
    { key: "action", label: "Aksi", align: "right" },
  ];

  const rows: Row[] = BOOKINGS.map((b) => ({
    id: b.reference,
    searchText: `${b.reference} ${b.customer} ${b.plate} ${b.service}`,
    sortValues: { ref: b.reference, customer: b.customer },
    cells: {
      ref: (
        <span className="font-mono font-semibold text-primary">
          {b.reference}
        </span>
      ),
      customer: <span className="font-semibold text-ink">{b.customer}</span>,
      vehicle: `${b.vehicle} · ${b.plate}`,
      service: b.service,
      schedule: b.schedule,
      status: <StatusBadge status={BOOKING_STATUS[b.status]} />,
      action: (
        <Link
          href={`/admin/bookings/${b.reference}`}
          className="font-semibold text-primary"
        >
          Buka
        </Link>
      ),
    },
  }));

  return (
    <>
      <Crumbs
        items={[{ label: "Admin", href: "/admin" }, { label: "Bookings" }]}
      />
      <PageHeader
        title="Daftar Booking"
        subtitle="Kelola semua booking masuk dan statusnya."
        actions={
          <>
            <ButtonLink href="#" variant="default" size="sm">
              Ekspor
            </ButtonLink>
            <ButtonLink href="#" variant="primary" size="sm">
              + Booking Manual
            </ButtonLink>
          </>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        searchPlaceholder="Cari referensi / pelanggan / plat"
      />

      {/* Detail preview */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            Detail Booking (contoh BK-2F9A)
          </h2>
          <Badge>Sub-rute /admin/bookings/[id]</Badge>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-muted">
                  Booking
                </p>
                <h3 className="font-mono text-lg font-bold text-ink">
                  BK-2F9A-77KQ
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Dibuat 12 Des 2026 · Guest
                </p>
              </div>
              <StatusBadge status={BOOKING_STATUS.confirmed} />
            </div>
            <div className="mt-3">
              <Tabs
                tabs={[
                  {
                    label: "Ringkasan",
                    content: (
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
                        <dt className="text-muted">Pelanggan</dt>
                        <dd className="text-right font-semibold text-ink">
                          Budi Santoso
                        </dd>
                        <dt className="text-muted">Kendaraan</dt>
                        <dd className="text-right font-semibold text-ink">
                          Avanza · B 1234 XYZ
                        </dd>
                        <dt className="text-muted">Layanan</dt>
                        <dd className="text-right font-semibold text-ink">
                          Ganti Oli Mesin
                        </dd>
                        <dt className="text-muted">Jadwal</dt>
                        <dd className="text-right font-semibold text-ink">
                          13 Des · 10:00
                        </dd>
                      </dl>
                    ),
                  },
                  {
                    label: "Survey",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        SRV-0042 · disetujui.
                      </p>
                    ),
                  },
                  {
                    label: "Work Order",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        WO-1180 · dikerjakan.
                      </p>
                    ),
                  },
                  {
                    label: "Invoice",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        INV-2201 · lunas.
                      </p>
                    ),
                  },
                  {
                    label: "Riwayat",
                    content: (
                      <p className="text-[11px] text-ink-soft">
                        Booking dibuat → dikonfirmasi → WO dibuat.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
            <Callout>
              Aksi lintas modul:
              <div className="mt-2 flex flex-wrap gap-1.5">
                <ButtonLink href="/admin/customers" variant="default" size="sm">
                  Lihat Pelanggan
                </ButtonLink>
                <ButtonLink href="/admin/surveys" variant="default" size="sm">
                  Buat Survey
                </ButtonLink>
                <ButtonLink href="/admin/work-orders" variant="dark" size="sm">
                  Konversi ke Work Order
                </ButtonLink>
                <ButtonLink href="/admin/sales" variant="default" size="sm">
                  Buat Invoice
                </ButtonLink>
              </div>
            </Callout>
          </div>

          <RelationPanel note="Panel ini mencegah “nyasar” ke sidebar; setiap entitas membuka record terkait.">
            <RecordLink
              href="/admin/customers"
              title="Budi Santoso"
              subtitle="CUST-0092 · Pelanggan"
            />
            <RecordLink
              href="/admin/customers"
              title="Toyota Avanza"
              subtitle="B 1234 XYZ · Kendaraan"
            />
            <RecordLink
              href="/admin/surveys"
              title="SRV-0044"
              subtitle="Survey · menunggu"
            />
            <RecordLink
              href="/admin/work-orders"
              title="WO-1180"
              subtitle="Work Order · assigned"
            />
            <RecordLink
              href="/admin/sales"
              title="INV-2201"
              subtitle="Invoice · belum bayar"
            />
          </RelationPanel>
        </div>
        <RelationMap
          nodes={[
            { label: "Customer" },
            { label: "Booking", current: true },
            { label: "Survey" },
            { label: "Work Order" },
            { label: "Invoice" },
          ]}
        />
      </div>
    </>
  );
}
