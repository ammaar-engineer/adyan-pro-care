"use client";

import { useMemo, useState } from "react";
import { Button } from "@/app/_components/button";
import { Input, Select } from "@/app/_components/field";
import { IconSearch } from "@/app/_components/icons";
import type { Service } from "@/app/_lib/mock";
import { ServiceCard } from "./service-card";
import { useCatalogAnimation } from "./service-catalog-anim";

const CATEGORIES = ["Semua kategori", "Perawatan rutin", "Perbaikan", "Paket"];

export function ServiceCatalog({ services }: { services: Service[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q);
      const matchCat = category === CATEGORIES[0] || s.category === category;
      return matchQuery && matchCat;
    });
  }, [services, query, category]);

  // Re-run animasi kartu setiap hasil filter berubah
  const gridRef = useCatalogAnimation(filtered.length);

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      {/* Filter sidebar */}
      <aside className="w-full shrink-0 lg:w-56">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <strong className="text-xs text-ink">Filter</strong>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(CATEGORIES[0]);
              }}
              className="text-[11px] text-muted hover:text-ink"
            >
              Reset
            </button>
          </div>
          <div className="mt-3">
            <p className="mb-1.5 text-[11px] font-semibold text-ink-soft">
              Kategori
            </p>
            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={
                    "rounded-md px-2 py-1.5 text-left text-[11px] " +
                    (category === c
                      ? "bg-fill font-semibold text-ink"
                      : "text-ink-soft hover:bg-canvas")
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Results */}
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <IconSearch size={15} />
            </span>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari layanan…"
              className="pl-9"
              aria-label="Cari layanan"
            />
          </div>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter kategori"
            className="sm:w-44"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </div>

        <p className="mb-3 text-xs text-ink-soft">
          Menampilkan {filtered.length} layanan
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface p-10 text-center">
            <p className="text-sm font-semibold text-ink">Tidak ada hasil</p>
            <p className="mt-1 text-xs text-ink-soft">
              Coba ubah kata kunci atau reset filter.
            </p>
            <Button
              variant="default"
              size="sm"
              className="mt-4"
              onClick={() => {
                setQuery("");
                setCategory(CATEGORIES[0]);
              }}
            >
              Reset filter
            </Button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
