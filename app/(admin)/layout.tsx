import type { ReactNode } from "react";
import { AdminMobileNav, AdminSidebar } from "./_components/admin-sidebar";
import { AdminTopbar } from "./_components/admin-topbar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-[#fafaf9]">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar />
        <AdminMobileNav />
        <div className="flex-1 px-4 py-5 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
