import { IconWifiOff } from "@/app/_components/icons";

/**
 * Banner offline statis (PRD §4: offline v1 hanya banner + shell read-only;
 * mutasi offline ditunda sampai kebijakan disetujui).
 */
export function OfflineBanner() {
  return (
    <div className="flex items-center justify-center gap-2 bg-warn-soft px-4 py-1.5 text-[10px] font-medium text-warn">
      <IconWifiOff size={13} />
      Mode offline — data ditampilkan dari cache, aksi dinonaktifkan.
    </div>
  );
}
