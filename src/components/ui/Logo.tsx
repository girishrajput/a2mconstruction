import Link from "next/link";
import { cn } from "@/lib/utils";

/** A2M wordmark: orange square mark + company name. `tone="dark"` is for dark backgrounds. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="A2M Construction Inc. — home"
      className={cn("group inline-flex items-center gap-2.5 rounded-sm sm:gap-3", className)}
    >
      <span
        aria-hidden
        className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] bg-brand-500 font-display text-[22px] font-bold tracking-tight text-ink-950 transition-transform duration-200 group-hover:-rotate-3 sm:h-11 sm:w-11"
      >
        A2M
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-[19px] font-bold tracking-wide uppercase sm:text-[23px]",
            tone === "dark" ? "text-white" : "text-ink-950",
          )}
        >
          A2M Construction
        </span>
        {/* The tagline is hidden below xl so the header row fits on phones and on the
            tightest desktop-nav width (1024px). */}
        <span
          className={cn(
            "mt-1 hidden text-[10.5px] font-semibold tracking-[0.18em] whitespace-nowrap uppercase xl:block",
            tone === "dark" ? "text-brand-400" : "text-brand-700",
          )}
        >
          Building Envelope Services · Encino, CA
        </span>
      </span>
    </Link>
  );
}
