import type { ComponentType, SVGProps } from "react";
import {
  IconBox,
  IconChart,
  IconClipboard,
  IconGrid,
  IconReceipt,
  IconSettings,
  IconShield,
  IconUsers,
  IconWallet,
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
      { href: "/admin", label: "Overview", icon: IconGrid },
      { href: "/admin/bookings", label: "Bookings", icon: IconClipboard },
      { href: "/admin/surveys", label: "Surveys", icon: IconClipboard },
      { href: "/admin/work-orders", label: "Work Orders", icon: IconClipboard },
    ],
  },
  {
    label: "Pelanggan & Aset",
    items: [
      { href: "/admin/customers", label: "Customers", icon: IconUsers },
      { href: "/admin/catalog", label: "Catalog", icon: IconGrid },
      { href: "/admin/inventory", label: "Inventory", icon: IconBox },
    ],
  },
  {
    label: "Keuangan",
    items: [
      { href: "/admin/sales", label: "Sales", icon: IconReceipt },
      { href: "/admin/finance", label: "Finance", icon: IconWallet },
    ],
  },
  {
    label: "SDM",
    items: [{ href: "/admin/hr", label: "HR", icon: IconUsers }],
  },
  {
    label: "Purna Jual",
    items: [{ href: "/admin/warranty", label: "Warranty", icon: IconShield }],
  },
  {
    label: "Insight",
    items: [{ href: "/admin/reports", label: "Reports", icon: IconChart }],
  },
  {
    label: "Sistem",
    items: [{ href: "/admin/settings", label: "Settings", icon: IconSettings }],
  },
];
