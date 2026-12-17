import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type SectionHeaderProps = {
  /** Small uppercase label above the title */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Heading level of the title; every page already has its single h1 */
  as?: "h2" | "h3";
  action?: { label: string; href: string };
  tone?: "light" | "dark";
  className?: string;
  /** id used by aria-labelledby on the parent section */
  id?: string;
};

/** Consistent eyebrow + title + intro block used at the top of every section. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  action,
  tone = "light",
  className,
  id,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase",
            tone === "dark" ? "text-brand-400" : "text-brand-700",
            centered && "justify-center",
          )}
        >
          <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "mt-3 font-display text-3xl leading-[1.1] font-bold tracking-wide uppercase sm:text-4xl lg:text-5xl",
          tone === "dark" ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed", tone === "dark" ? "text-ink-300" : "text-ink-500")}>
          {description}
        </p>
      )}
      {action && (
        <div className={cn("mt-8 flex flex-wrap gap-4", centered && "justify-center")}>
          <Button href={action.href} variant={tone === "dark" ? "accent" : "outline"}>
            {action.label}
          </Button>
        </div>
      )}
    </div>
  );
}
