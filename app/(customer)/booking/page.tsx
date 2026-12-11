import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingWizard } from "./_components/booking-wizard";

export const metadata: Metadata = {
  title: "Booking",
};

async function BookingContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8">
      <div className="mb-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Booking
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
          Booking tanpa akun
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          Selesaikan dalam beberapa langkah. Anda tidak perlu membuat akun.
        </p>
      </div>
      <BookingWizard initialService={service} />
    </div>
  );
}

export default function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <BookingContent searchParams={searchParams} />
    </Suspense>
  );
}
