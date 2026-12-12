"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/app/_lib/utils";
import { ADMIN_NAV, ADMIN_SECONDARY_NAV } from "./admin-nav";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi admin"
      className="hidden w-[220px] shrink-0 flex-col gap-4 overflow-y-auto bg-ink px-3 py-4 text-white lg:flex"
    >
      <Link
        href="/admin"
        className="flex items-center gap-2.5 px-2 pb-3.5 font-bold"
      >
        <span className="grid size-7 place-items-center rounded-md bg-primary text-sm font-extrabold">
          A
        </span>
        <span className="leading-tight">
          <span className="block text-[14px] tracking-tight">
            AdyanPro Admin
          </span>
        </span>
      </Link>
      {[...ADMIN_NAV, ...ADMIN_SECONDARY_NAV].map((group) => (
        <div key={group.label}>
          <p className="px-2 pb-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/40">
            {group.label}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              const secondary = ADMIN_SECONDARY_NAV.includes(group);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[11.5px] transition-colors",
                    active
                      ? "bg-white/15 font-semibold text-white"
                      : secondary
                        ? "text-white/45 hover:bg-white/10 hover:text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <item.icon
                    size={15}
                    className={active ? "text-primary-soft" : "text-white/50"}
                  />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      <div className="mt-auto border-t border-white/15 px-2 pt-3 text-[10px] text-white/50">
        Role: Admin · v1.0
      </div>
    </nav>
  );
}

export function AdminMobileNav() {
  const pathname = usePathname();
  const items = ADMIN_NAV.flatMap((g) => g.items);
  return (
    <nav
      aria-label="Navigasi admin mobile"
      className="flex gap-1 overflow-x-auto bg-ink px-2 py-2 lg:hidden"
    >
      {items.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "whitespace-nowrap rounded px-2.5 py-1.5 text-[10px]",
              active ? "bg-white/20 font-semibold text-white" : "text-white/70",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
