"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Badge } from "@/app/_components/badge";
import { Button } from "@/app/_components/button";
import { Field, Input, Select, Textarea } from "@/app/_components/field";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
} from "@/app/_components/icons";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";
import { BRANCHES, getService, SERVICES, TIME_SLOTS } from "@/app/_lib/mock";
import { cn, PRICE_PLACEHOLDER } from "@/app/_lib/utils";

const STEPS = [
  "Layanan",
  "Kendaraan",
  "Jadwal",
  "Kontak",
  "Konfirmasi",
] as const;

function Stepper({ current }: { current: number }) {
  return (
    <ol
      className="flex flex-wrap items-center gap-1.5"
      aria-label="Langkah booking"
    >
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-center gap-1.5">
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full border text-[11px] font-bold",
                done && "border-ink bg-ink text-white",
                active && "border-primary bg-primary text-white",
                !done && !active && "border-line-strong bg-surface text-muted",
              )}
            >
              {done ? <IconCheck size={13} /> : i + 1}
            </span>
            <span
              className={cn(
                "hidden text-xs sm:inline",
                active ? "font-semibold text-ink" : "text-muted",
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 ? (
              <span className="mx-1 hidden h-px w-5 bg-line-strong sm:block" />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function BookingWizard({ initialService }: { initialService?: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState(
    initialService && getService(initialService)
      ? initialService
      : SERVICES[0].slug,
  );
  const [vehicle, setVehicle] = useState({ model: "", plate: "" });
  const [schedule, setSchedule] = useState({ date: "", time: "" });
  const [contact, setContact] = useState({ name: "", phone: "", notes: "" });

  const service = useMemo(
    () => getService(serviceSlug) ?? SERVICES[0],
    [serviceSlug],
  );

  // Animasi transisi antar langkah wizard (interaktif)
  const stepBodyRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion() || !stepBodyRef.current) return;
      gsap.fromTo(
        stepBodyRef.current,
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.45, ease: EASE },
      );
    },
    { scope: stepBodyRef, dependencies: [step] },
  );
  const canNext = [
    Boolean(serviceSlug),
    vehicle.model.trim().length > 0,
    Boolean(schedule.date && schedule.time),
    contact.name.trim().length > 0 && contact.phone.trim().length > 0,
    true,
  ][step];

  function next() {
    if (!canNext) return;
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  }
  function back() {
    if (step > 0) setStep((s) => s - 1);
  }
  function submit() {
    // Server akan membuat referensi; di wireframe kita arahkan ke contoh.
    router.push("/booking/confirmation/BK-2F9A");
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <div className="min-w-0 flex-1">
        <Stepper current={step} />

        <div
          ref={stepBodyRef}
          className="mt-5 rounded-[var(--radius-card)] border border-line bg-surface p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-ink">{STEPS[step]}</h2>
            <Badge tone="accent">
              Langkah {step + 1} dari {STEPS.length}
            </Badge>
          </div>

          {step === 0 ? (
            <div className="space-y-2">
              {SERVICES.map((s) => (
                <label
                  key={s.slug}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-md border p-3 text-sm",
                    serviceSlug === s.slug
                      ? "border-primary bg-primary-soft/40"
                      : "border-line",
                  )}
                >
                  <span>
                    <span className="block font-semibold text-ink">
                      {s.name}
                    </span>
                    <span className="block text-[11px] text-ink-soft">
                      {s.category} · {s.duration}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="service"
                    checked={serviceSlug === s.slug}
                    onChange={() => setServiceSlug(s.slug)}
                    className="size-4 accent-[var(--color-primary)]"
                  />
                </label>
              ))}
            </div>
          ) : null}

          {step === 1 ? (
            <div>
              <Field label="Model kendaraan" htmlFor="model">
                <Input
                  id="model"
                  value={vehicle.model}
                  onChange={(e) =>
                    setVehicle((v) => ({ ...v, model: e.target.value }))
                  }
                  placeholder="Contoh: Toyota Avanza"
                />
              </Field>
              <Field label="Nomor polisi" htmlFor="plate">
                <Input
                  id="plate"
                  value={vehicle.plate}
                  onChange={(e) =>
                    setVehicle((v) => ({ ...v, plate: e.target.value }))
                  }
                  placeholder="Contoh: B 1234 XYZ"
                />
              </Field>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <Field label="Tanggal" htmlFor="date">
                <Input
                  id="date"
                  type="date"
                  value={schedule.date}
                  onChange={(e) =>
                    setSchedule((s) => ({ ...s, date: e.target.value }))
                  }
                />
              </Field>
              <div className="mb-3.5">
                <p className="mb-1.5 text-[11px] font-semibold text-ink-soft">
                  Slot waktu tersedia
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((t, i) => {
                    const disabled = i >= 6;
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSchedule((s) => ({ ...s, time: t }))}
                        className={cn(
                          "rounded-md border px-2 py-2 text-[11px] font-semibold",
                          disabled && "cursor-not-allowed opacity-40",
                          schedule.time === t
                            ? "border-primary bg-primary text-white"
                            : "border-line-strong bg-surface text-ink hover:bg-canvas",
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-[10px] text-muted">
                  Slot abu-abu tidak tersedia.
                </p>
              </div>
              <Field label="Cabang" htmlFor="branch">
                <Select id="branch" defaultValue={BRANCHES[0]}>
                  {BRANCHES.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </Select>
              </Field>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <Field label="Nama lengkap" htmlFor="name">
                <Input
                  id="name"
                  value={contact.name}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, name: e.target.value }))
                  }
                  placeholder="Nama Anda"
                />
              </Field>
              <Field
                label="Nomor WhatsApp"
                htmlFor="phone"
                hint="Kami akan mengirim konfirmasi via WhatsApp."
              >
                <Input
                  id="phone"
                  value={contact.phone}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, phone: e.target.value }))
                  }
                  placeholder="08xxxxxxxxxx"
                />
              </Field>
              <Field label="Catatan (opsional)" htmlFor="notes">
                <Textarea
                  id="notes"
                  value={contact.notes}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, notes: e.target.value }))
                  }
                  placeholder="Tambahkan catatan untuk teknisi…"
                />
              </Field>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-3 text-xs">
              <p className="text-ink-soft">
                Periksa kembali detail booking Anda. Total biaya dihitung server
                saat konfirmasi.
              </p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-md border border-line bg-canvas p-4">
                <dt className="text-muted">Layanan</dt>
                <dd className="text-right font-semibold text-ink">
                  {service.name}
                </dd>
                <dt className="text-muted">Kendaraan</dt>
                <dd className="text-right font-semibold text-ink">
                  {vehicle.model || "—"}{" "}
                  {vehicle.plate ? `· ${vehicle.plate}` : ""}
                </dd>
                <dt className="text-muted">Jadwal</dt>
                <dd className="text-right font-semibold text-ink">
                  {schedule.date || "—"}{" "}
                  {schedule.time ? `· ${schedule.time}` : ""}
                </dd>
                <dt className="text-muted">Nama</dt>
                <dd className="text-right font-semibold text-ink">
                  {contact.name || "—"}
                </dd>
              </dl>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Button variant="default" onClick={back} disabled={step === 0}>
            <IconArrowLeft size={15} /> Kembali
          </Button>
          {step < STEPS.length - 1 ? (
            <Button variant="primary" onClick={next} disabled={!canNext}>
              Lanjut <IconArrowRight size={15} />
            </Button>
          ) : (
            <Button variant="primary" onClick={submit}>
              Konfirmasi Booking <IconCheck size={15} />
            </Button>
          )}
        </div>
      </div>

      {/* Ringkasan */}
      <aside className="w-full lg:sticky lg:top-20 lg:w-[320px]">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">Ringkasan Booking</h2>
            <Badge>Draft</Badge>
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Layanan</dt>
              <dd className="text-right font-semibold text-ink">
                {service.name}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Kendaraan</dt>
              <dd className="text-right font-semibold text-ink">
                {vehicle.model || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Jadwal</dt>
              <dd className="text-right font-semibold text-ink">
                {schedule.time || "—"}
              </dd>
            </div>
          </dl>
          <div className="my-3 h-px bg-line" />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">Estimasi</span>
            <span className="text-sm font-bold text-ink">
              {PRICE_PLACEHOLDER}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-muted">
            Total &amp; pajak dihitung server saat konfirmasi.
          </p>
        </div>
      </aside>
    </div>
  );
}
