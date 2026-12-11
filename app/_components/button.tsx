import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/app/_lib/utils";

type Variant = "primary" | "default" | "ghost" | "dark" | "danger";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white border-primary hover:bg-primary-hover",
  default: "bg-surface text-ink border-line-strong hover:bg-canvas",
  ghost:
    "bg-transparent text-ink border-line-strong border-dashed hover:bg-canvas",
  dark: "bg-ink text-white border-ink hover:bg-ink-soft",
  danger: "bg-surface text-danger border-danger-soft hover:bg-danger-soft",
};

const sizes: Record<Size, string> = {
  sm: "px-2.5 py-1.5 text-[11px]",
  md: "px-3.5 py-2 text-xs",
};

const baseCls =
  "inline-flex items-center justify-center gap-1.5 rounded-md border font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:pointer-events-none";

export function Button({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: {
  variant?: Variant;
  size?: Size;
} & ComponentProps<"button">) {
  return (
    <button
      className={cn(baseCls, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "default",
  size = "md",
  className,
  children,
  href,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={cn(baseCls, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
