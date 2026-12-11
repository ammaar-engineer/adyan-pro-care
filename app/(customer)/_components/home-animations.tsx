"use client";

import { useRef } from "react";
import { CountUp } from "@/app/_components/count-up";
import { Reveal } from "@/app/_components/reveal";
import {
  DUR,
  EASE,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/app/_lib/gsap";

/**
 * Animasi halaman beranda:
 * - Hero: timeline intro (fade + slide per elemen, ilustrasi pop masuk)
 * - Ilustrasi: parallax interaktif mengikuti kursor mouse
 * - Kategori/paket/langkah: stagger reveal saat scroll
 */
export function HomePageAnimation({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // 1) Intro hero
      const tl = gsap.timeline({ defaults: { ease: EASE, duration: DUR } });
      tl.from("[data-hero]", { opacity: 0, y: 28, stagger: 0.1 })
        .from(
          "[data-hero-illustration]",
          { opacity: 0, scale: 0.9, duration: 0.8, ease: "back.out(1.4)" },
          "-=0.6",
        )
        .from(
          "[data-hero-badge]",
          { opacity: 0, y: 10, stagger: 0.07 },
          "-=0.4",
        );

      // 2) Parallax ilustrasi mengikuti kursor (interaktif)
      const illustration = root.current?.querySelector(
        "[data-hero-illustration]",
      );
      if (illustration) {
        const onMove = (e: MouseEvent) => {
          const rect = illustration.getBoundingClientRect();
          const dx =
            (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
          const dy =
            (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
          gsap.to(illustration, {
            x: dx * 30,
            y: dy * 20,
            rotation: dx * 2,
            duration: 0.6,
            ease: "power2.out",
          });
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
      }
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}

/** Grid kartu kategori yang muncul ber-stagger + efek hover interaktif. */
export function CategoryCardsAnimation({
  children,
}: {
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = root.current?.querySelectorAll("[data-category-card]");
      if (!cards?.length) return;

      gsap.from(cards, {
        opacity: 0,
        y: 24,
        duration: DUR,
        ease: EASE,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });

      cards.forEach((card) => {
        const icon = card.querySelector("[data-category-icon]");
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { y: -4, duration: 0.25, ease: EASE });
          if (icon)
            gsap.to(icon, {
              scale: 1.15,
              rotation: -8,
              duration: 0.3,
              ease: "back.out(2)",
            });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { y: 0, duration: 0.3, ease: EASE });
          if (icon)
            gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: EASE });
        });
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}

/** Statistik dengan angka count-up. */
export function StatsAnimation({ stats }: { stats: Array<[string, string]> }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {stats.map(([big, small]) => (
        <div
          key={small}
          data-stat-card
          className="rounded-[var(--radius-card)] border border-line bg-surface p-4 text-center"
        >
          <p className="text-2xl font-extrabold text-ink">
            <CountUp value={big} />
          </p>
          <p className="mt-1 text-xs text-ink-soft">{small}</p>
        </div>
      ))}
    </div>
  );
}

/** Kartu statistik juga di-reveal saat scroll. */
export function StatsReveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(root.current?.querySelectorAll("[data-stat-card]") ?? [], {
        opacity: 0,
        scale: 0.92,
        duration: DUR,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });
    },
    { scope: root },
  );
  return <div ref={root}>{children}</div>;
}

/** Langkah "cara kerja" — garis progres + stagger. */
export function StepsAnimation({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = root.current?.querySelectorAll("[data-step]");
      if (!items?.length) return;
      gsap.from(items, {
        opacity: 0,
        x: -24,
        duration: DUR,
        ease: EASE,
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });
    },
    { scope: root },
  );
  return <div ref={root}>{children}</div>;
}
