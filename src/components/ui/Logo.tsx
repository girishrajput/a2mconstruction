import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * A2M Construction Inc. logo matching 474d8e93a3c8.jpg:
 * Bold "A 2 M" on top, white "CONSTRUCTION INC." inside the #38A3E0 sky-blue bar.
 * `tone="dark"` adapts the top wordmark for dark backgrounds.
 */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="A2M Construction Inc. — home"
      className={cn("group inline-flex flex-col items-stretch rounded-sm leading-none select-none", className)}
    >
      <span
        className={cn(
          "pl-[0.14em] text-center font-display text-[1.65rem] font-bold tracking-[0.28em] uppercase transition-opacity group-hover:opacity-85",
          tone === "dark" ? "text-white" : "text-ink-950",
        )}
      >
        A2M
      </span>
      <span className="mt-0.5 bg-brand-500 px-2.5 py-[3px] text-center font-sans text-[9px] font-bold tracking-[0.22em] whitespace-nowrap text-white uppercase">
        CONSTRUCTION INC.
      </span>
    </Link>
  );
}
