import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, PhoneCall, Smartphone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact A2M Construction | Request a Quote in Encino, CA",
  description:
    "Request a quote from A2M Construction Inc. in Encino, CA. Call (818) 995-9459 for roofing, waterproofing, sheet metal and glazing work across Los Angeles.",
  path: "/contact",
  image: "/images/contact-office.jpg",
  imageAlt: "Placeholder photo of the A2M Construction office in Encino, California",
  imageWidth: 1200,
  imageHeight: 800,
});

const infoCards = [
  {
    icon: PhoneCall,
    label: "Office",
    value: site.phones.office.label,
    href: site.phones.office.href,
    note: "Business hours — estimates, scheduling and general questions.",
  },
  {
    icon: Smartphone,
    label: "Mobile",
    value: site.phones.mobile.label,
    href: site.phones.mobile.href,
    note: "For active leaks and urgent building envelope calls.",
  },
  {
    icon: MapPin,
    label: "Office address",
    value: "15760 Ventura Boulevard #700, Encino, CA 91436",
    href: site.mapLinkUrl,
    note: "In the heart of the San Fernando Valley, serving Los Angeles and the surrounding region.",
  },
  {
    icon: Clock,
    label: "Roof Service Department",
    value: "Emergency leak response",
    href: "/services/repairs-maintenance",
    note: "Active leaks do not wait for an appointment. Call the office and we will dispatch a crew.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title="Contact us"
        description="Request an estimate, ask about a service or report a leak. Fill in the form and we will get back to you within one business day — or call the office and speak with our team."
      />

      <section aria-labelledby="contact-form-title" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="contact-form-title" className="sr-only">
                Request a quote
              </h2>
              <QuoteForm />
            </div>

            <aside className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-wide text-ink-950 uppercase sm:text-4xl">
                Contact details
              </h2>
              <ul className="mt-6 space-y-4">
                {infoCards.map((card) => {
                  const Icon = card.icon;
                  const external = card.href.startsWith("http");
                  return (
                    <li key={card.label} className="rounded-lg border border-ink-200 bg-white p-5 shadow-sm">
                      <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.15em] text-ink-500 uppercase">
                        <Icon aria-hidden className="h-4 w-4 text-brand-700" />
                        {card.label}
                      </p>
                      <a
                        href={card.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="mt-2 block text-lg font-semibold text-ink-950 underline-offset-4 hover:text-brand-700 hover:underline"
                      >
                        {card.value}
                      </a>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{card.note}</p>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-title" className="border-t border-ink-200 bg-ink-50 py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="map-title"
                className="font-display text-3xl leading-[1.1] font-bold tracking-wide text-ink-950 uppercase sm:text-4xl"
              >
                Visit our office
              </h2>
              <p className="mt-3 text-ink-600">
                15760 Ventura Boulevard #700, Encino, CA 91436 — in the heart of the San Fernando Valley, serving Los Angeles
                and the surrounding region.
              </p>
            </div>
            <a
              href={site.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand-700 underline underline-offset-4"
            >
              Open in Google Maps
              <ExternalLink aria-hidden className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-ink-200 bg-ink-100 shadow-sm">
            <iframe
              src={site.mapEmbedUrl}
              title="Map showing the A2M Construction office at 15760 Ventura Boulevard #700, Encino, CA 91436"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-96 w-full border-0"
            />
          </div>
          <p className="mt-2 text-sm text-ink-500">Having trouble viewing the map? Use the &ldquo;Open in Google Maps&rdquo; link above.</p>
        </Container>
      </section>
    </>
  );
}
