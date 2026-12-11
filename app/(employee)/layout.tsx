import type { ReactNode } from "react";
import { Logo } from "@/app/_components/logo";
import { EmployeeBottomNav } from "./_components/employee-nav";
import { OfflineBanner } from "./_components/offline-banner";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col border-x border-line bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="flex items-center justify-between px-4 py-2.5">
          <Logo subtitle="Employee" href="/employee" />
          <span className="grid size-8 place-items-center rounded-full bg-fill text-[11px] font-bold text-ink">
            RH
          </span>
        </div>
        <OfflineBanner />
      </header>
      <main className="flex-1 px-4 pb-24 pt-4">{children}</main>
      <EmployeeBottomNav />
    </div>
  );
}
