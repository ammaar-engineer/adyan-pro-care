import { IconBell, IconSearch } from "@/app/_components/icons";

export function AdminTopbar() {
  return (
    <header className="flex h-14 items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">
      <div className="relative w-full max-w-sm">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <IconSearch size={15} />
        </span>
        <input
          type="search"
          placeholder="Cari booking, customer, invoice…"
          aria-label="Pencarian global"
          className="w-full rounded-md border border-line bg-surface py-1.5 pl-9 pr-3 text-[11px] text-ink placeholder:text-muted focus:border-primary"
        />
      </div>
      <div className="ml-auto flex items-center gap-2.5 text-[11px] text-ink-soft">
        <span className="hidden rounded-full border border-line px-2 py-0.5 sm:inline">
          Role: Admin
        </span>
        <button
          type="button"
          aria-label="Notifikasi"
          className="grid size-8 place-items-center rounded-md border border-line text-ink-soft"
        >
          <IconBell size={16} />
        </button>
        <span className="grid size-8 place-items-center rounded-full bg-fill text-[11px] font-bold text-ink">
          BS
        </span>
      </div>
    </header>
  );
}
