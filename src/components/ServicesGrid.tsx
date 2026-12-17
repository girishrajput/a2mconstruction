import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";

/** Grid of every service card, with an optional "not sure what you need?" tile to complete the rows. */
export function ServicesGrid({ withCtaTile = true }: { withCtaTile?: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.slug}>
          <ServiceCard service={service} className="h-full" />
        </li>
      ))}
      {withCtaTile && (
        <li>
          <Link
            href="/contact"
            className="group flex h-full flex-col justify-between rounded-lg border-2 border-dashed border-brand-500 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10"
          >
            <div>
              <Sparkles aria-hidden className="h-8 w-8 text-brand-600" />
              <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">Not sure what you need?</h3>
              <p className="mt-2 leading-relaxed text-ink-500">
                Describe the problem and we will recommend the right service — or put together a complete envelope plan for your
                building.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
              Request an estimate
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      )}
    </ul>
  );
}
