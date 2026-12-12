import type { ComponentType, SVGProps } from "react";
import {
  IconClipboard,
  IconGrid,
  IconUsers,
} from "@/app/_components/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export interface AdminNavItem {
  href: string;
  label: string;
  icon: Icon;
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    label: "Operasional",
    items: [
      { href: "/admin", label: "Beranda", icon: IconGrid },
      { href: "/admin/bookings", label: "Booking", icon: IconClipboard },
      { href: "/admin/work-orders", label: "Pekerjaan", icon: IconClipboard },
    ],
  },
  {
    label: "Data",
    items: [
      { href: "/admin/customers", label: "Pelanggan", icon: IconUsers },
      { href: "/admin/catalog", label: "Layanan", icon: IconGrid },
    ],
  },
];

/** Halaman pendukung tetap tersedia tetapi tidak ditonjolkan di navigasi MVP. */
export const ADMIN_SECONDARY_NAV: AdminNavGroup[] = [
  {
    label: "Lainnya",
    items: [
      { href: "/admin/surveys", label: "Surveys", icon: IconClipboard },
      { href: "/admin/inventory", label: "Inventory", icon: IconClipboard },
      { href: "/admin/sales", label: "Sales", icon: IconClipboard },
      { href: "/admin/finance", label: "Finance", icon: IconClipboard },
      { href: "/admin/hr", label: "HR", icon: IconUsers },
      { href: "/admin/warranty", label: "Warranty", icon: IconClipboard },
      { href: "/admin/reports", label: "Reports", icon: IconGrid },
      { href: "/admin/settings", label: "Settings", icon: IconGrid },
    ],
  },
];
