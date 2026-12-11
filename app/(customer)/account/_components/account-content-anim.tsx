"use client";

import { type ReactNode, useRef } from "react";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";

/**
 * Animasi masuk untuk konten halaman akun:
 * konten utama fade-up saat berganti halaman (per navigasi).
 */
export function AccountContentAnimation({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.from(ref.current.children, {
        opacity: 0,
        y: 18,
        duration: DUR,
        ease: EASE,
        stagger: 0.08,
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="min-w-0 flex-1">
      {children}
    </section>
  );
}
