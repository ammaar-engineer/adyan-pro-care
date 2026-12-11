"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCalendar,
  IconClipboard,
  IconHome,
  IconUser,
} from "@/app/_components/icons";
import { cn } from "@/app/_lib/utils";

const ITEMS = [
  { href: "/employee", label: "Beranda", icon: IconHome, exact: true },
  { href: "/employee/attendance", label: "Absensi", icon: IconCalendar },
  { href: "/employee/commissions", label: "Komisi", icon: IconClipboard },
  { href: "/employee/profile", label: "Profil", icon: IconUser },
];

export function EmployeeBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navigasi employee"
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-line bg-surface"
    >
      <div className="grid grid-cols-4">
        {ITEMS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 py-2.5 text-[10px]",
                active ? "font-semibold text-primary" : "text-ink-soft",
              )}
            >
              <item.icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
