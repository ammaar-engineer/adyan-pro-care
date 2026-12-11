"use client";

import { useRef } from "react";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";

/**
 * Kartu layanan yang beranimasi saat filter/query berubah:
 * kartu lama fade-out cepat, kartu baru fade-in stagger.
 */
export function useCatalogAnimation(dep?: unknown) {
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  useGSAP(
    () => {
      // Grid dirender ulang saat `filtered` berubah; animasikan kartu baru
      const cards = gridRef.current?.querySelectorAll("[data-service-card]");
      if (!cards?.length) return;
      if (prefersReducedMotion()) return;
      if (firstRun.current) {
        firstRun.current = false;
        // Kali pertama: reveal saat scroll
        gsap.from(cards, {
          opacity: 0,
          y: 24,
          duration: DUR,
          ease: EASE,
          stagger: 0.06,
        });
      } else {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 14, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: EASE,
            stagger: 0.05,
            overwrite: true,
          },
        );
      }
    },
    { scope: gridRef, dependencies: [dep] },
  );

  return gridRef;
}

/** Hover interaktif untuk kartu layanan (dipanggil dari ServiceCard client). */
export function serviceCardHoverHandlers() {
  return {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion()) return;
      gsap.to(e.currentTarget, { y: -4, duration: 0.25, ease: EASE });
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion()) return;
      gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: EASE });
    },
  };
}
