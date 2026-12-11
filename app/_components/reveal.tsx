"use client";

import { type ReactNode, useRef } from "react";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";
import { cn } from "@/app/_lib/utils";

/**
 * Reveal konten saat masuk viewport (fade + slide up) dengan stagger
 * untuk setiap elemen ber-atribut data-reveal di dalamnya.
 *
 * Pemakaian:
 *   <Reveal>
 *     <p data-reveal>...</p>
 *     <div data-reveal>...</div>
 *   </Reveal>
 */
export function Reveal({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const targets = ref.current?.querySelectorAll("[data-reveal]");
      if (!targets?.length) return;

      gsap.from(targets, {
        opacity: 0,
        y: 24,
        duration: DUR,
        ease: EASE,
        stagger,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
