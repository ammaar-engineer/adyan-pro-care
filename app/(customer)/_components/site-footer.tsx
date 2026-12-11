import Link from "next/link";
import { Logo } from "@/app/_components/logo";

const COLUMNS = [
  { title: "Layanan", links: ["Perawatan rutin", "Perbaikan", "Paket hemat"] },
  { title: "Perusahaan", links: ["Tentang kami", "Cabang", "Karier"] },
  { title: "Bantuan", links: ["FAQ", "Hubungi kami", "Kebijakan privasi"] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-canvas">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-[24ch] text-xs text-ink-soft">
            Perawatan kendaraan terpercaya, dari booking sampai selesai.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wide text-ink-soft">
              {col.title}
            </h3>
            <ul className="space-y-1.5">
              {col.links.map((l) => (
                <li key={l}>
                  <Link
                    href="#"
                    className="text-xs text-ink-soft hover:text-ink"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-5 py-3 text-center text-[11px] text-muted">
        © 2026 AdyanPro Care. Semua hak dilindungi.
      </div>
    </footer>
  );
}
