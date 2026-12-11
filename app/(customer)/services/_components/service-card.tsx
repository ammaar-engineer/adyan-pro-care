import Link from "next/link";
import { Badge } from "@/app/_components/badge";
import { IconClock } from "@/app/_components/icons";
import type { Service } from "@/app/_lib/mock";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-4">
      <div className="mb-3 grid min-h-[96px] place-items-center rounded-md border border-dashed border-line-strong bg-canvas text-[11px] text-muted">
        Foto layanan
      </div>
      <Badge>{service.category}</Badge>
      <p className="mt-2 text-sm font-semibold text-ink">{service.name}</p>
      <p className="mt-1 line-clamp-2 flex-1 text-xs text-ink-soft">
        {service.summary}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
          <IconClock size={13} /> {service.duration}
        </span>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center rounded-md bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-primary-hover"
        >
          Detail
        </Link>
      </div>
    </div>
  );
}
