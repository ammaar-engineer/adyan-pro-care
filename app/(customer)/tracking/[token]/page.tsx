import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackingPanel } from "./_components/tracking-panel";

export const metadata: Metadata = { title: "Tracking" };

async function TrackingContent({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8">
      <div className="mb-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Tracking
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
          Pantau status booking
        </h1>
        <p className="mt-1 text-xs text-ink-soft">
          Demi keamanan, verifikasi diperlukan sebelum data ditampilkan.
        </p>
      </div>
      <TrackingPanel reference={token} />
    </div>
  );
}

export default function TrackingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <TrackingContent params={params} />
    </Suspense>
  );
}
