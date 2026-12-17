import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, PhoneCall } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getService, services, type Service } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: service.imageAlt,
    imageWidth: 1200,
    imageHeight: 800,
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s): s is Service => s !== undefined);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.excerpt,
    url: `${site.url}/services/${service.slug}`,
    image: `${site.url}${service.image}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.serviceAreas.map((name) => ({ "@type": "City", name })),
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]}
        title={service.headline}
        description={service.excerpt}
        image={{ src: service.image, alt: service.imageAlt }}
      >
        <Button href={`/contact?service=${service.slug}`} variant="accent" size="lg">
          Request an Estimate
        </Button>
        <Button href={site.phones.office.href} variant="outlineLight" size="lg">
          <PhoneCall aria-hidden className="h-5 w-5" />
          {site.phones.office.label}
        </Button>
      </PageHero>

      <section aria-labelledby="overview-title" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader id="overview-title" eyebrow="Overview" title={`${service.name} for your building`} />
              <div className="mt-6 space-y-5">
                {service.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-ink-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-5">
              <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">Industries served</h2>
                <ul className="mt-4 space-y-3">
                  {service.industries.map((industry) => (
                    <li key={industry} className="flex items-start gap-3 text-ink-700">
                      <CircleCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      <span>{industry}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-ink-200 pt-6 text-sm leading-relaxed text-ink-500">
                  Looking for a sector we serve?{" "}
                  <Link href="/clients" className="font-semibold text-brand-700 underline underline-offset-4">
                    See who we work with
                  </Link>
                  .
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-ink-950 p-6 text-white sm:p-8">
                <p className="text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">Roof Service Department</p>
                <p className="mt-2 font-display text-2xl font-bold tracking-wide uppercase">Leaking right now?</p>
                <p className="mt-2 leading-relaxed text-ink-300">
                  Active leaks do not wait for an appointment. Call the office and we will dispatch a crew.
                </p>
                <Button href={site.phones.office.href} variant="accent" className="mt-5">
                  <PhoneCall aria-hidden className="h-4 w-4" />
                  {site.phones.office.label}
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section aria-labelledby="capabilities-title" className="bg-ink-50 py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="capabilities-title"
            eyebrow="Capabilities"
            title="Key capabilities"
            description={`The ${service.name.toLowerCase()} systems and services our crews install, repair and maintain.`}
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((capability) => (
              <li key={capability.title} className="rounded-lg border border-ink-200 bg-white p-6">
                <CircleCheck aria-hidden className="h-6 w-6 text-brand-600" />
                <h3 className="mt-4 font-display text-xl font-bold tracking-wide text-ink-950 uppercase">{capability.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{capability.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FaqSection faqs={service.faqs} id="service-faq" />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="py-16 sm:py-24">
          <Container>
            <SectionHeader
              id="related-title"
              eyebrow="Pair it with"
              title="Related services"
              description="Envelope problems rarely stop at one trade. These are the services most often combined with this one."
              action={{ label: "View all services", href: "/services" }}
            />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedService) => (
                <li key={relatedService.slug}>
                  <ServiceCard service={relatedService} className="h-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand
        title={`Plan your ${service.name.toLowerCase()} project`}
        description={`Tell us about the building and the work you need. We will review the scope and come back to you with a recommended system and a written estimate.`}
      />

      <JsonLd id="service-jsonld" data={serviceSchema} />
    </>
  );
}
