import { PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  title?: string;
  description?: string;
  className?: string;
};

/** Bottom call-to-action band: quote button + click-to-call, with a hazard stripe on top. */
export function CtaBand({
  title = "Ready to start your project?",
  description = "Tell us about your building and the work you need. We will review the scope and get back to you with next steps — or call the office and speak with our team today.",
  className,
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-band-title" className={cn("bg-ink-950 text-white", className)}>
      <div aria-hidden className="hazard-stripes h-2 w-full" />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">
              <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
              Get started
            </p>
            <h2
              id="cta-band-title"
              className="mt-3 font-display text-4xl leading-[1.1] font-bold tracking-wide uppercase sm:text-5xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-300">{description}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end lg:flex-col xl:flex-row">
            <Button href="/contact" variant="accent" size="lg">
              Request a Quote
            </Button>
            <Button href={site.phones.office.href} variant="outlineLight" size="lg">
              <PhoneCall aria-hidden className="h-5 w-5" />
              {site.phones.office.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
