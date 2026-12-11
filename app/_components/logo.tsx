import Link from "next/link";
import { cn } from "@/app/_lib/utils";

export function Logo({
  href = "/",
  subtitle,
  tone = "dark",
  className,
}: {
  href?: string;
  subtitle?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2.5 font-bold", className)}
    >
      <span className="grid size-7 place-items-center rounded-md bg-primary text-sm font-extrabold text-white">
        A
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block text-[15px] tracking-tight",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          AdyanPro Care
        </span>
        {subtitle ? (
          <span
            className={cn(
              "block text-[10px] font-medium",
              tone === "light" ? "text-white/60" : "text-muted",
            )}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
