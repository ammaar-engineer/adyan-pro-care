import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/app/_lib/utils";

export function Card({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-surface",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardBody({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div className={cn("p-4", className)} {...props}>
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  action,
  className,
}: {
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("mb-3 flex items-center justify-between gap-3", className)}
    >
      <h2 className="text-sm font-bold text-ink">{title}</h2>
      {action}
    </div>
  );
}

/** Placeholder garis untuk konten dinamis (low-fidelity). */
export function Line({
  w = "w-full",
  className,
}: {
  w?: string;
  className?: string;
}) {
  return <div className={cn("h-2 rounded bg-fill", w, className)} />;
}
