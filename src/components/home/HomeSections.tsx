import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, PhoneCall, Sun, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { ServicesGrid } from "@/components/ServicesGrid";
import { getFeaturedProjects } from "@/data/projects";
import { sectors, site } from "@/data/site";

const eyebrow = "flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase";

/** Homepage hero: headline, tagline, sub-headline, trust badges and dual CTAs over a project photo. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Image
        src="/images/hero/hero-envelope.jpg"
        alt="Placeholder photo: commercial building envelope project by A2M Construction in Los Angeles"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-brand-500" />

      <Container className="relative py-20 sm:py-28 lg:py-36">
        <div className="max-w-4xl">
          <p className={eyebrow}>
            <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
            Building Envelope Contractor · Encino, CA
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[0.98] font-bold tracking-wide uppercase sm:text-6xl lg:text-7xl">
            Building envelope contractor for commercial, industrial &amp; public works projects
          </h1>
          <p className="mt-6 max-w-2xl text-xl font-medium text-white sm:text-2xl">{site.tagline}</p>
          <p className="mt-2 text-lg font-semibold text-brand-400 sm:text-xl">{site.subHeadline}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact" variant="accent" size="lg">
              Request an Estimate
            </Button>
            <Button href="/services" variant="outlineLight" size="lg">
              Explore Services
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Button>
          </div>
          <p className="mt-5 text-ink-300">
            or call the office at{" "}
            <a href={site.phones.office.href} className="font-semibold text-white underline decoration-brand-500 underline-offset-4 hover:text-brand-400">
              {site.phones.office.label}
            </a>
          </p>
        </div>

        <ul aria-label="Why building owners choose A2M" className="mt-14 grid gap-3 sm:grid-cols-3">
          <li className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <Icon name="union" className="h-6 w-6 shrink-0 text-brand-500" />
            <div>
              <p className="font-semibold">Union Craftsmen</p>
              <p className="text-sm text-ink-300">Factory-trained Union craftsmen and women</p>
            </div>
          </li>
          <li className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <Icon name="building" className="h-6 w-6 shrink-0 text-brand-500" />
            <div>
              <p className="font-semibold">Commercial · Industrial · Public Works</p>
              <p className="text-sm text-ink-300">Institutional and government sectors too</p>
            </div>
          </li>
          <li className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <Icon name="landmark" className="h-6 w-6 shrink-0 text-brand-500" />
            <div>
              <p className="font-semibold">Encino, CA</p>
              <p className="text-sm text-ink-300">Serving Los Angeles &amp; the San Fernando Valley</p>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}

/** Positioning statement with three proof points. */
export function WhyA2M() {
  const points = [
    {
      icon: "hardhat",
      title: "Factory-trained Union crews",
      text: "Our craftsmen and women are trained by the manufacturers whose systems they install, and they bring that training to every roof, wall and deck.",
    },
    {
      icon: "award",
      title: "Highest quality materials",
      text: "We specify proven roofing, waterproofing, metal and glazing products so the envelope we build today is still performing decades from now.",
    },
    {
      icon: "shield",
      title: "One contractor for the envelope",
      text: "Roofing, waterproofing, sheet metal and glazing installed by coordinated teams, so the transitions between systems — where leaks start — are our responsibility.",
    },
  ] as const;

  return (
    <section aria-labelledby="why-title" className="bg-white py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            id="why-title"
            eyebrow="Who we are"
            title="The one-stop shop for your construction projects"
            description={site.positioning}
          />
        </div>
        <ul className="space-y-6 lg:col-span-7">
          {points.map((point) => (
            <li key={point.title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-ink-900 text-brand-400">
                <Icon name={point.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">{point.title}</h3>
                <p className="mt-1 leading-relaxed text-ink-600">{point.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Core services overview grid linking to each dedicated service page. */
export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-ink-50 py-16 sm:py-24">
      <Container>
        <SectionHeader
          id="services-title"
          eyebrow="Our services"
          title="Core building envelope services"
          description="From the roof down to the foundation and from the sheet metal shop to the curtain wall, A2M Construction covers every part of the commercial building envelope — plus the mechanical, electrical and low-voltage trades that complete a project."
          action={{ label: "View all services", href: "/services" }}
        />
        <div className="mt-12">
          <ServicesGrid />
        </div>
      </Container>
    </section>
  );
}

/** Dedicated Roof Service Department / emergency leak banner. */
export function EmergencyBanner() {
  return (
    <section aria-labelledby="emergency-title" className="relative bg-brand-500 text-ink-950">
      <div aria-hidden className="hazard-stripes absolute inset-y-0 left-0 w-2 sm:w-3" />
      <Container className="grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:items-center">
        <div className="flex items-start gap-5 lg:col-span-8">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-ink-950 text-brand-500">
            <PhoneCall aria-hidden className="h-7 w-7" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-[0.2em] uppercase">Roof Service Department · Emergency leak response</p>
            <h2 id="emergency-title" className="mt-1 font-display text-3xl leading-tight font-bold tracking-wide uppercase sm:text-4xl">
              Roof leak? We answer the call.
            </h2>
            <p className="mt-3 max-w-3xl text-lg font-medium">
              Our dedicated Roof Service Department handles emergency leak calls, roof repairs and small roofing projects across
              Los Angeles, with versatile technicians who find the source and fix it correctly.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <Button href={site.phones.office.href} variant="primary" size="lg">
            <PhoneCall aria-hidden className="h-5 w-5" />
            {site.phones.office.label}
          </Button>
          <Button href="/services/repairs-maintenance" variant="outline" size="lg">
            Repairs &amp; Maintenance
            <ArrowRight aria-hidden className="h-5 w-5" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

const sustainableItems = [
  { icon: Sun, title: "Cool roofs", text: "Reflective membranes and coatings that lower roof temperatures and cooling costs." },
  { icon: Leaf, title: "Green (vegetated) roofs", text: "Living roofs that insulate, manage stormwater and extend membrane life." },
  { icon: Zap, title: "Daylighting", text: "Skylights and daylighting systems that cut electric lighting in large interiors." },
  { icon: Sun, title: "Solar power installations", text: "Roof-mounted solar installed with the roof, not on top of it." },
] as const;

/** Sustainable & energy-saving systems callout. */
export function SustainableCallout() {
  return (
    <section aria-labelledby="sustainable-title" className="bg-white py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-200 shadow-xl">
            <Image
              src="/images/services/sustainable-energy.jpg"
              alt="Placeholder photo: cool roof with rooftop solar installation by A2M Construction"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeader
            id="sustainable-title"
            eyebrow="Sustainable & energy-saving systems"
            title="Roofing that pays you back"
            description="Energy efficiency is now a requirement for California buildings, and the roof is the best place to start. We integrate cool roofs, vegetated systems, daylighting and solar into a single engineered envelope."
          />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {sustainableItems.map((item) => {
              const Glyph = item.icon;
              return (
                <li key={item.title} className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-100 text-brand-800">
                    <Glyph aria-hidden className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink-950">{item.title}</p>
                    <p className="text-sm leading-relaxed text-ink-600">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8">
            <Button href="/services/sustainable-energy" variant="outline">
              Explore sustainable systems
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** "Just ask" — the custom design shop for special projects. */
export function CustomDesignShop() {
  return (
    <section aria-labelledby="just-ask-title" className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-24">
      <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0" />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className={eyebrow}>
            <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
            Just ask
          </p>
          <h2 id="just-ask-title" className="mt-3 font-display text-4xl leading-[1.1] font-bold tracking-wide uppercase sm:text-5xl">
            Custom design shop for your special projects
          </h2>
          <blockquote className="mt-6 border-l-4 border-brand-500 pl-5 text-xl font-medium text-ink-200 sm:text-2xl">
            &ldquo;We are a custom design shop just for your special projects, we will do it.&rdquo;
          </blockquote>
          <p className="mt-6 leading-relaxed text-ink-300">
            Have a detail that does not exist in any catalogue? Our sheet metal shop fabricates one-of-a-kind profiles, our glazing
            crews build custom frames and skylights, and our waterproofing team designs solutions for conditions no standard system was
            made for. Bring us the drawing, the sample or the idea — just ask.
          </p>
          <ul className="mt-6 grid gap-2 text-ink-200 sm:grid-cols-2">
            {["Custom sheet metal profiles and finishes", "Specialty glazing and skylight configurations", "Unique waterproofing and flashing details", "Match-to-existing restoration work"].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/contact" variant="accent" size="lg">
              Start the conversation
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 shadow-2xl">
            <Image
              src="/images/custom-design-shop.jpg"
              alt="Placeholder photo: custom sheet metal fabrication in the A2M Construction design shop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Featured sectors served. */
export function SectorsSection() {
  return (
    <section aria-labelledby="sectors-title" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader
          id="sectors-title"
          eyebrow="Sectors we serve"
          title="Commercial, industrial, institutional and public works"
          description="A2M Construction provides building envelope services to private owners and public agencies alike, with the documentation, scheduling and accountability each sector demands."
          action={{ label: "Meet our clients", href: "/clients" }}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => (
            <li key={sector.slug}>
              <Link href="/clients" className="group flex h-full flex-col overflow-hidden rounded-lg border border-ink-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/10">
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
                  <Image
                    src={sector.image}
                    alt={`Placeholder photo for ${sector.name} sector projects`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-md bg-ink-950/85 text-brand-400">
                    <Icon name={sector.icon} className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase group-hover:text-brand-700">
                    {sector.shortName}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{sector.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Three featured case studies linking to the portfolio. */
export function FeaturedProjects() {
  const featured = getFeaturedProjects(3);
  return (
    <section aria-labelledby="featured-projects-title" className="bg-ink-50 py-16 sm:py-24">
      <Container>
        <SectionHeader
          id="featured-projects-title"
          eyebrow="Featured projects"
          title="Recent work across Los Angeles"
          description="Sample case studies showing the scope of our roofing, waterproofing, sheet metal and glazing work. Full project details are being prepared."
          action={{ label: "View all projects", href: "/projects" }}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
          </ul>
        </Container>
      </section>
    );
  }
