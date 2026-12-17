import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

type BreadcrumbsProps = {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
};

/** Accessible breadcrumb trail with matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, tone = "light", className }: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((item) => item.href)
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: `${site.url}${item.href === "/" ? "" : item.href}`,
      })),
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-1.5 gap-y-1",
          tone === "dark" ? "text-ink-300" : "text-ink-500",
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />}
              {isLast || !item.href ? (
                <span aria-current={isLast ? "page" : undefined} className="font-semibold text-current">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-sm underline-offset-4 hover:underline",
                    tone === "dark" ? "hover:text-brand-400" : "hover:text-brand-700",
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  );
}
