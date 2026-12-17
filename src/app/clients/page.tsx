import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { clientLogos, testimonials } from "@/data/clients";
import { getSector, sectors, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Clients & Sectors Served | A2M Construction Inc.",
  description:
    "A2M Construction serves commercial, industrial, institutional and local, State and Federal public works clients in Encino and across Los Angeles.",
  path: "/clients",
  image: "/images/sectors/commercial.jpg",
  imageAlt: "Placeholder photo of a commercial building served by A2M Construction",
  imageWidth: 1200,
  imageHeight: 800,
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Clients" }]}
        title="Who we work with"
        description="Building owners, facility managers, developers, architects, school districts and public agencies across Los Angeles rely on A2M Construction for building envelope work. These are the sectors we serve."
        image={{ src: "/images/sectors/commercial.jpg", alt: "Placeholder photo of a commercial building served by A2M Construction" }}
      />

      <section aria-labelledby="sectors-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="sectors-title"
            eyebrow="Sectors served"
            title="Four sectors, one standard of work"
            description="Every sector brings its own occupants, schedules and code requirements. Our crews plan around them."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {sectors.map((sector) => (
              <li key={sector.slug} className="overflow-hidden rounded-lg border border-ink-200 bg-white">
                <div className="relative aspect-[16/7] overflow-hidden bg-ink-900">
                  <Image
                    src={sector.image}
                    alt={`Placeholder photo representing ${sector.name} projects`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-sm bg-ink-950/85 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
                    {sector.shortName}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-100 text-brand-800">
                      <Icon name={sector.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">{sector.name}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink-600">{sector.description}</p>
                  <h4 className="mt-5 text-sm font-semibold tracking-[0.15em] text-ink-500 uppercase">Typical projects</h4>
                  <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {sector.examples.map((example) => (
                      <li key={example} className="flex items-start gap-2 text-sm text-ink-700">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="logos-title" className="bg-ink-50 py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="logos-title"
            eyebrow="Our clients"
            title="Client roster"
            description="Client names and logos are added here as permission to publish them is confirmed."
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {clientLogos.map((client, index) => {
              const sector = getSector(client.sector);
              return (
                <li
                  key={`${client.sector}-${index}`}
                  className="flex aspect-[3/2] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-ink-300 bg-white p-4 text-center"
                >
                  {client.logo && client.name ? (
                    <Image src={client.logo} alt={`${client.name} logo`} width={160} height={80} className="max-h-16 w-auto object-contain" />
                  ) : (
                    <>
                      <Icon name="building" className="h-8 w-8 text-ink-400" />
                      <span className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Client logo</span>
                      <span className="text-xs text-ink-400">{sector.shortName}</span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="testimonials-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="testimonials-title"
            eyebrow="Testimonials"
            title="What clients say"
            description="Feedback from the building owners, facility managers and agency staff we work with."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => {
              const sector = getSector(testimonial.sector);
              const hasQuote = testimonial.quote.length > 0;
              return (
                <li key={`${testimonial.sector}-${index}`} className="flex h-full flex-col rounded-lg border border-ink-200 bg-white p-6 sm:p-8">
                  <Quote aria-hidden className="h-8 w-8 text-brand-500" />
                  {hasQuote ? (
                    <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-800">“{testimonial.quote}”</blockquote>
                  ) : (
                    <p className="mt-4 flex-1 rounded-md bg-ink-50 p-4 text-sm leading-relaxed text-ink-500">
                      A reference from a {sector.name.toLowerCase()} client will appear here.
                    </p>
                  )}
                  <footer className="mt-6 border-t border-ink-200 pt-4">
                    {hasQuote ? (
                      <>
                        <p className="font-semibold text-ink-950">{testimonial.name}</p>
                        <p className="text-sm text-ink-500">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm font-semibold tracking-wide text-ink-500 uppercase">{sector.shortName} client</p>
                    )}
                  </footer>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Add your building to our client list"
        description={`Call the office at ${site.phones.office.label} or send the details of your project. We will review the scope and get back to you with next steps.`}
      />
    </>
  );
}
