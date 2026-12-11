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
 * Animasi halaman konfirmasi booking:
 * - Ikon centang "pop" dengan efek spring
 * - Konten muncul bertahap dari atas ke bawah
 */
export function ConfirmationAnimation({
  children,
}: {
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.from("[data-confirm-icon]", {
        scale: 0,
        rotation: -30,
        duration: 0.7,
        ease: "back.out(2)",
      }).from(
        "[data-confirm]",
        { opacity: 0, y: 20, duration: DUR, stagger: 0.12 },
        "-=0.3",
      );

      // Cincin kecil "ripple" pada ikon centang
      const icon = root.current?.querySelector(
        "[data-confirm-icon]",
      ) as HTMLElement | null;
      if (icon) {
        const ring = document.createElement("span");
        ring.style.cssText =
          "position:absolute;inset:0;border-radius:9999px;border:2px solid currentColor;opacity:0;";
        icon.style.position = "relative";
        icon.appendChild(ring);
        gsap.to(ring, {
          scale: 1.8,
          opacity: 0.5,
          duration: 1,
          delay: 0.5,
          ease: "power2.out",
          onComplete: () => ring.remove(),
        });
      }
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
