"use client";

import { type ReactNode, useMemo, useState } from "react";
import { IconChevronDown, IconSearch } from "@/app/_components/icons";
import { cn } from "@/app/_lib/utils";

export interface Column {
  key: string;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
}

export interface Row {
  id: string;
  searchText: string;
  cells: Record<string, ReactNode>;
  sortValues?: Record<string, string | number>;
}

export function DataTable({
  columns,
  rows,
  searchPlaceholder = "Cari…",
  emptyLabel = "Tidak ada data.",
}: {
  columns: Column[];
  rows: Row[];
  searchPlaceholder?: string;
  emptyLabel?: string;
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [asc, setAsc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = q
      ? rows.filter((r) => r.searchText.toLowerCase().includes(q))
      : rows;
    if (sortKey) {
      out = [...out].sort((a, b) => {
        const av = a.sortValues?.[sortKey] ?? "";
        const bv = b.sortValues?.[sortKey] ?? "";
        if (av < bv) return asc ? -1 : 1;
        if (av > bv) return asc ? 1 : -1;
        return 0;
      });
    }
    return out;
  }, [rows, query, sortKey, asc]);

  function toggleSort(key: string) {
    if (sortKey === key) {
      setAsc((v) => !v);
    } else {
      setSortKey(key);
      setAsc(true);
    }
  }

  return (
    <div>
      <div className="mb-2.5">
        <div className="relative max-w-xs">
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted">
            <IconSearch size={14} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full rounded-md border border-line-strong bg-surface py-1.5 pl-8 pr-2.5 text-[11px] text-ink placeholder:text-muted focus:border-primary"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full whitespace-nowrap text-left text-[10px]">
          <thead>
            <tr className="border-b border-line-strong bg-canvas text-[8.5px] uppercase tracking-wide text-ink-soft">
              {columns.map((c) => (
                <th
                  key={c.key}
                  className={cn(
                    "px-2.5 py-2 font-semibold",
                    c.align === "right" && "text-right",
                  )}
                >
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(c.key)}
                      className="inline-flex items-center gap-1 hover:text-ink"
                    >
                      {c.label}
                      <IconChevronDown
                        size={11}
                        className={cn(
                          "transition-transform",
                          sortKey === c.key && !asc && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-2.5 py-8 text-center text-muted"
                >
                  {emptyLabel}
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="border-b border-line last:border-0">
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      className={cn(
                        "px-2.5 py-2.5 text-ink-soft",
                        c.align === "right" && "text-right",
                      )}
                    >
                      {r.cells[c.key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[9px] text-muted">
        {filtered.length} baris · sorting &amp; filter dikendalikan API pada
        implementasi nyata.
      </p>
    </div>
  );
}
