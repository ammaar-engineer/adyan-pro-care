"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCar,
  IconClipboard,
  IconLogout,
  IconReceipt,
  IconShield,
  IconUser,
} from "@/app/_components/icons";
import { cn } from "@/app/_lib/utils";

const ITEMS = [
  { href: "/account", label: "Profil", icon: IconUser, exact: true },
  { href: "/account/vehicles", label: "Kendaraan", icon: IconCar },
  { href: "/account/bookings", label: "Booking", icon: IconClipboard },
  { href: "/account/invoices", label: "Invoice", icon: IconReceipt },
  { href: "/account/warranty", label: "Warranty", icon: IconShield },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1 overflow-auto lg:flex-col"
      aria-label="Navigasi akun"
    >
      {ITEMS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-xs",
              active
                ? "bg-fill font-bold text-ink"
                : "text-ink-soft hover:bg-canvas",
            )}
          >
            <item.icon size={15} />
            {item.label}
          </Link>
        );
      })}
      <div className="hidden border-t border-line pt-1 lg:mt-1 lg:block">
        <Link
          href="#"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-xs text-ink-soft hover:bg-canvas"
        >
          <IconLogout size={15} /> Keluar
        </Link>
      </div>
    </nav>
  );
}
