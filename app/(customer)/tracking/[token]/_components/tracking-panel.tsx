"use client";

import { useRef, useState } from "react";
import { Badge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { IconCheck, IconLock } from "@/app/_components/icons";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";
import { TRACKING_STAGES } from "@/app/_lib/status";
import { cn } from "@/app/_lib/utils";

export function TrackingPanel({ reference }: { reference: string }) {
  const [verified, setVerified] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const currentStage = 2; // contoh: pengerjaan servis

  const statusRef = useRef<HTMLDivElement>(null);

  // Animasi "unlock" saat verifikasi berhasil: blur hilang + panel pop in
  useGSAP(
    () => {
      if (!verified || prefersReducedMotion() || !statusRef.current) return;
      gsap.fromTo(
        statusRef.current,
        { scale: 0.97, opacity: 0.4 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.6)" },
      );
      // Stagger titik status
      gsap.from(statusRef.current.querySelectorAll("li"), {
        opacity: 0,
        x: -16,
        duration: DUR,
        ease: EASE,
        stagger: 0.1,
        delay: 0.15,
      });
    },
    { dependencies: [verified], scope: statusRef },
  );

  // Titik status aktif berdenyut lembut (interaktif/ambient)
  useGSAP(
    () => {
      if (!statusRef.current) return;
      const dot = statusRef.current.querySelector("[data-current-dot]");
      if (dot && !prefersReducedMotion()) {
        gsap.to(dot, {
          scale: 1.25,
          opacity: 0.55,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    },
    { dependencies: [verified], scope: statusRef },
  );

  function setDigit(i: number, v: string) {
    const digit = v.replace(/\D/g, "").slice(-1);
    setOtp((prev) => prev.map((d, idx) => (idx === i ? digit : d)));
  }

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
      {/* Gerbang verifikasi */}
      <div className="w-full lg:w-[420px]">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
          <Badge tone="warn">
            <IconLock size={12} className="mr-1" /> Verifikasi
          </Badge>
          <h2 className="mt-2.5 text-base font-bold text-ink">
            Konfirmasi akses tracking
          </h2>
          <p className="mt-1.5 text-xs text-ink-soft">
            Masukkan kode OTP yang dikirim ke WhatsApp terdaftar untuk melihat
            status booking.
          </p>
          <div className="mt-4">
            <p className="mb-1.5 text-[11px] font-semibold text-ink-soft">
              Kode OTP
            </p>
            <div className="flex gap-2">
              {otp.map((d, i) => (
                <input
                  key={`otp-digit-${i + 1}`}
                  value={d}
                  onChange={(e) => setDigit(i, e.target.value)}
                  inputMode="numeric"
                  aria-label={`Digit OTP ${i + 1}`}
                  className="size-12 rounded-md border border-line-strong bg-surface text-center font-mono text-lg text-ink focus:border-primary"
                />
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-muted">
              Belum menerima kode? Kirim ulang (dibatasi).
            </p>
          </div>
          <Button
            variant="primary"
            className="mt-4 w-full"
            onClick={() => setVerified(true)}
          >
            Verifikasi &amp; Lihat Status
          </Button>
          <p className="mt-2 text-center text-[10px] text-muted">
            Mekanisme token vs OTP belum final di PRD.
          </p>
        </div>
      </div>

      {/* Panel status (terkunci sebelum verifikasi) */}
      <div className="relative min-w-0 flex-1">
        <div
          ref={statusRef}
          className={cn(
            "rounded-[var(--radius-card)] border border-line bg-surface p-4",
            !verified && "pointer-events-none select-none blur-[3px]",
          )}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-muted">Booking</p>
              <p className="font-mono text-sm font-bold text-ink">
                {reference}
              </p>
            </div>
            <Badge tone="accent">Sedang dikerjakan</Badge>
          </div>
          <div className="my-3 h-px bg-line" />
          <h3 className="mb-3 text-sm font-bold text-ink">Status Proses</h3>
          <ol className="space-y-3">
            {TRACKING_STAGES.map((stage, i) => {
              const done = i < currentStage;
              const current = i === currentStage;
              return (
                <li key={stage} className="relative flex gap-3">
                  {i < TRACKING_STAGES.length - 1 ? (
                    <span className="absolute left-[11px] top-6 h-[calc(100%-8px)] w-0.5 bg-line" />
                  ) : null}
                  <span
                    data-current-dot={current ? "" : undefined}
                    className={cn(
                      "z-10 grid size-6 shrink-0 place-items-center rounded-full border-2 bg-surface text-[10px]",
                      done && "border-primary bg-primary text-white",
                      current &&
                        "border-primary text-primary ring-4 ring-primary-soft",
                      !done && !current && "border-line-strong",
                    )}
                  >
                    {done ? <IconCheck size={12} /> : current ? "•" : ""}
                  </span>
                  <div className="pb-1">
                    <p
                      className={cn(
                        "text-xs",
                        current
                          ? "font-semibold text-ink"
                          : done
                            ? "text-ink"
                            : "text-muted",
                      )}
                    >
                      {stage}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {!verified ? (
          <div className="absolute inset-0 grid place-items-center rounded-[var(--radius-card)] bg-surface/40">
            <span className="flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white">
              <IconLock size={13} /> Terkunci — verifikasi dulu
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
