import type { Metadata } from "next";
import { StatusBadge } from "@/app/_components/badge";
import { INVOICES } from "@/app/_lib/mock";
import { INVOICE_STATUS } from "@/app/_lib/status";
import { PRICE_PLACEHOLDER } from "@/app/_lib/utils";

export const metadata: Metadata = { title: "Invoice" };

export default function AccountInvoicesPage() {
  return (
    <div>
      <div className="mb-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Akun
        </p>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
          Invoice Saya
        </h1>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line-strong bg-canvas text-[9px] uppercase tracking-wide text-ink-soft">
                <th className="px-3 py-2 font-semibold">Invoice</th>
                <th className="px-3 py-2 font-semibold">Sumber</th>
                <th className="px-3 py-2 font-semibold">Jatuh tempo</th>
                <th className="px-3 py-2 font-semibold">Total</th>
                <th className="px-3 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id} className="border-b border-line last:border-0">
                  <td className="px-3 py-2.5 font-mono text-ink">{inv.id}</td>
                  <td className="px-3 py-2.5 text-ink-soft">{inv.source}</td>
                  <td className="px-3 py-2.5 text-ink-soft">{inv.due}</td>
                  <td className="px-3 py-2.5 font-semibold text-ink">
                    {PRICE_PLACEHOLDER}
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusBadge status={INVOICE_STATUS[inv.status]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-[10px] text-muted">
        Nilai total ditampilkan dari server.
      </p>
    </div>
  );
}
