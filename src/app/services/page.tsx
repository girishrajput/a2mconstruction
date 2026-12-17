import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { SectorsSection } from "@/components/home/HomeSections";
import { PageHero } from "@/components/PageHero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Building Envelope Services in Los Angeles, CA | A2M",
  description:
    "Roofing, waterproofing, sheet metal, glazing, repairs, sustainable roofing, flooring, plumbing, electrical and data cabling for Los Angeles buildings.",
  path: "/services",
  imageAlt: "Placeholder photo of a commercial roofing project by A2M Construction in Los Angeles",
});

const deliverySteps = [
  {
    icon: "pencil",
    title: "Assess and design",
    text: "We inspect the building, review drawings and prior repairs, and identify the root cause — not just the visible symptom. You receive a written scope with system options and a clear recommendation.",
  },
  {
    icon: "clipboard",
    title: "Plan and quote",
    text: "A detailed estimate covers materials, labor, scheduling, access, safety planning and any tenant or occupant coordination, so there are no surprises once the crew is on site.",
  },
  {
    icon: "construction",
    title: "Build and support",
    text: "Factory-trained Union crews install the work with materials from established manufacturers, our sheet metal shop fabricates the terminations, and the Roof Service Department stays available after the job.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Building Envelope Services"
        description="Complete building envelope services for commercial, industrial, institutional and public works buildings — plus the interior trades that finish the project. Every service is delivered by factory-trained Union craftsmen and women using the highest quality materials and products."
        image={{ src: "/images/projects/office-reroof.jpg", alt: "Placeholder photo of a commercial office building reroof by A2M Construction" }}
      >
        <Button href="/contact" variant="accent" size="lg">
          Request an Estimate
        </Button>
        <Button href={site.phones.office.href} variant="outlineLight" size="lg">
          Call {site.phones.office.label}
        </Button>
      </PageHero>

      <section aria-labelledby="all-services-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="all-services-title"
            eyebrow="What we do"
            title="One contractor for the whole envelope"
            description="From the roof down to the plumbing, electrical and data systems inside the building, A2M coordinates the trades so you manage one contract, one schedule and one warranty contact."
          />
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </Container>
      </section>

      <section aria-labelledby="delivery-title" className="bg-ink-950 py-16 text-white sm:py-24">
        <Container>
          <SectionHeader
            id="delivery-title"
            eyebrow="How we deliver"
            title="A straightforward path from first call to finished work"
            description="Most building owners come to us with a symptom — a stain on a ceiling, a rising energy bill, a failed inspection. Here is how we turn that into work that lasts."
            tone="dark"
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {deliverySteps.map((step, index) => (
              <li key={step.title} className="rounded-lg border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-brand-500 text-ink-950">
                    <Icon name={step.icon} className="h-6 w-6" />
                  </span>
                  <span aria-hidden className="font-display text-5xl font-bold text-white/10">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-white uppercase">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <SectorsSection />
      <CtaBand />
    </>
  );
}
