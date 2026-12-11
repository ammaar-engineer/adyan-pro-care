import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/app/_lib/utils";

const fieldCls =
  "w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-primary";

export function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-3.5">
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[11px] font-semibold text-ink-soft"
      >
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-[10px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldCls, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(fieldCls, "min-h-[84px] resize-y", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <select
      className={cn(fieldCls, "appearance-none pr-8", className)}
      {...props}
    >
      {children}
    </select>
  );
}
