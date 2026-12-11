import type { ReactNode } from "react";
import { AccountContentAnimation } from "./_components/account-content-anim";
import { AccountNav } from "./_components/account-nav";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:w-52">
          <AccountNav />
        </aside>
        <AccountContentAnimation>{children}</AccountContentAnimation>
      </div>
    </div>
  );
}
