import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
};

/** Card in the services grid: icon, name, excerpt and a link to the service page. */
export function ServiceCard({ service, className }: ServiceCardProps) {
  const name = service.shortName ?? service.name;
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col rounded-lg border border-ink-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/10",
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-md bg-ink-900 text-brand-400 transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-ink-950">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      {/* Two lines of heading are reserved so side-by-side cards keep their text and link aligned
          when one name (e.g. "Sustainable & Energy-Saving Systems") wraps. */}
      <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-ink-950 uppercase transition-colors group-hover:text-brand-700 sm:min-h-16">
        {name}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-ink-500">{service.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-900">
        Learn more
        <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
