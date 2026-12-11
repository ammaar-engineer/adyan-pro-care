"use client";

import { useEffect, useRef, useState } from "react";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";

/**
 * Angka yang menghitung naik (count-up) ketika masuk viewport.
 * Mendukung format sederhana seperti "12.000+", "4.8/5", "30 hari".
 */
export function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  // Parse: bagian numerik di awal, sisanya dipertahankan (mis. "+", "/5", " hari")
  const match = value.match(/^([\d.,]+)(.*)$/);
  const target = match
    ? parseFloat(match[1].replace(/\./g, "").replace(",", "."))
    : 0;
  const decimals = match && /[.,]/.test(match[1]) ? 1 : 0;
  const suffix = match ? match[2] : "";

  useGSAP(
    () => {
      if (prefersReducedMotion() || !match) {
        setDone(true);
        return;
      }
      const obj = { n: 0 };
      gsap.to(obj, {
        n: target,
        duration: 1.2,
        ease: EASE,
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = formatNumber(obj.n, decimals) + suffix;
          }
        },
        onComplete: () => setDone(true),
      });
    },
    { dependencies: [value] },
  );

  // Setelah animasi selesai, tampilkan nilai asli (aman terhadap format aneh)
  useEffect(() => {
    if (done && ref.current) ref.current.textContent = value;
  }, [done, value]);

  return (
    <span ref={ref} className={className}>
      {prefersReducedMotion() || !match
        ? value
        : formatNumber(0, decimals) + suffix}
    </span>
  );
}

function formatNumber(n: number, decimals: number) {
  if (decimals) return n.toFixed(1);
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
