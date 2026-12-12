"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ButtonLink } from "@/app/_components/button";
import { IconMenu, IconX } from "@/app/_components/icons";
import { Logo } from "@/app/_components/logo";
import { EASE, gsap, useGSAP } from "@/app/_lib/gsap";
import { cn } from "@/app/_lib/utils";

const NAV = [
  { href: "/", label: "Beranda", match: (p: string) => p === "/" },
  {
    href: "/services",
    label: "Layanan",
    match: (p: string) => p.startsWith("/services"),
  },
  {
    href: "/booking",
    label: "Booking",
    match: (p: string) => p.startsWith("/booking"),
  },
  {
    href: "/tracking",
    label: "Tracking",
    match: (p: string) => p.startsWith("/tracking"),
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  // Animasi buka menu mobile: slide down + stagger item
  useGSAP(
    () => {
      if (!open || !mobileNavRef.current) return;
      gsap.from(mobileNavRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: EASE,
        onComplete: () =>
          gsap.set(mobileNavRef.current, { clearProps: "height" }),
      });
      gsap.from(mobileNavRef.current.querySelectorAll("a"), {
        opacity: 0,
        x: -12,
        duration: 0.3,
        ease: EASE,
        stagger: 0.05,
        delay: 0.1,
      });
    },
    { dependencies: [open], scope: mobileNavRef },
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-5 px-5 py-3">
        <Logo />
        <nav
          className="hidden items-center gap-5 md:flex"
          aria-label="Navigasi utama"
        >
          {NAV.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-b-2 py-1 text-[13px] transition-colors",
                  active
                    ? "border-ink font-semibold text-ink"
                    : "border-transparent text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {/* Sementara untuk development: pintasan ke dashboard admin */}
          {process.env.NODE_ENV === "development" ? (
            <ButtonLink
              href="/admin"
              variant="default"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Admin
            </ButtonLink>
          ) : null}
          <ButtonLink
            href="/account/login"
            variant="default"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Masuk
          </ButtonLink>
          <ButtonLink href="/booking" variant="primary" size="sm">
            Booking Sekarang
          </ButtonLink>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-md border border-line text-ink md:hidden"
          >
            {open ? <IconX size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div ref={mobileNavRef} className="overflow-hidden">
          <nav
            className="border-t border-line bg-surface px-5 py-2 md:hidden"
            aria-label="Navigasi mobile"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-md px-2 py-2 text-sm",
                  item.match(pathname)
                    ? "bg-canvas font-semibold text-ink"
                    : "text-ink-soft",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2 text-sm text-ink-soft"
            >
              Masuk / Akun
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
