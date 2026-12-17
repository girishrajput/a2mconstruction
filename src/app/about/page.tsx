import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About A2M Construction | Encino Building Envelope Contractor",
  description:
    "A2M Construction is a Union building envelope contractor in Encino, CA serving commercial, industrial, institutional and public works clients in Los Angeles.",
  path: "/about",
  image: "/images/about-team.jpg",
  imageAlt: "Placeholder photo of the A2M Construction team at the Encino, CA office",
  imageWidth: 1200,
  imageHeight: 800,
});

const pillars = [
  {
    icon: "union",
    title: "Factory-trained Union craftsmen",
    text: "Our field teams are Union craftsmen and women who are trained by the manufacturers whose systems they install, so every roof, membrane, flashing and glass unit goes in the way it was engineered to.",
  },
  {
    icon: "shield",
    title: "The whole envelope, one contractor",
    text: "Roofing, waterproofing, sheet metal, glazing, repairs and sustainable systems are delivered by one company. Joints between trades are our responsibility, not a dispute between subcontractors.",
  },
  {
    icon: "hammer",
    title: "Custom design and sheet metal shop",
    text: "Special conditions, odd penetrations and architectural metal are fabricated in our own shop. If your project needs something that does not come in a box, just ask — we will build it.",
  },
  {
    icon: "landmark",
    title: "Public works experience",
    text: "We serve local, State and Federal public works clients alongside commercial, industrial and institutional owners, and we understand the documentation, safety and scheduling that public projects require.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title="About A2M Construction"
        description={site.positioning}
        image={{ src: "/images/about-team.jpg", alt: "Placeholder photo of the A2M Construction team at the Encino, CA office" }}
      >
        <Button href="/contact" variant="accent" size="lg">
          Request a Quote
        </Button>
        <Button href="/projects" variant="outlineLight" size="lg">
          See Our Projects
        </Button>
      </PageHero>

      <section aria-labelledby="who-title" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeader
                id="who-title"
                eyebrow="Who we are"
                title="Welcome to a world of possibilities!"
                description={site.tagline}
              />
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-700">
                <p>
                  A2M Construction Inc. is a building envelope contractor based in Encino, California, in the heart of the San
                  Fernando Valley. We work on commercial, industrial and institutional buildings and on local, State and Federal
                  public works projects throughout Los Angeles and the surrounding region.
                </p>
                <p>
                  Our focus is the envelope — the roof, walls, windows, waterproofing and metal work that keep water out and
                  keep the building working. Because envelope failures rarely respect trade boundaries, we bring roofing,
                  waterproofing, sheet metal and glazing crews together under one contract, supported by flooring, plumbing,
                  electrical and data cabling teams when a project calls for them.
                </p>
                <p>
                  Every crew is made up of factory-trained Union craftsmen and women, and we use the highest quality materials
                  and products from established manufacturers. That combination is why building owners, facility managers and
                  public agencies come to us as the one-stop shop for their construction projects.
                </p>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-200 shadow-xl">
                <Image
                  src="/images/about-shop.jpg"
                  alt="Placeholder photo of the A2M Construction custom design and sheet metal shop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-ink-500">
                Our custom design shop fabricates sheet metal and special conditions for projects of every size.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section aria-labelledby="pillars-title" className="bg-ink-50 py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="pillars-title"
            eyebrow="What sets us apart"
            title="Built on craftsmanship, training and one-point responsibility"
            description="Four things define how A2M Construction works on every commercial, industrial, institutional and public works project."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="rounded-lg border border-ink-200 bg-white p-6 sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-brand-500 text-ink-950">
                  <Icon name={pillar.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">{pillar.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="design-shop-title" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-200 shadow-xl">
                <Image
                  src="/images/custom-design-shop.jpg"
                  alt="Placeholder photo of custom sheet metal fabricated in the A2M Construction design shop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <div className="lg:col-span-6">
              <SectionHeader
                id="design-shop-title"
                eyebrow="Just ask"
                title="A custom design shop for your special projects"
              />
              <blockquote className="mt-6 border-l-4 border-brand-500 pl-5 text-xl font-medium leading-relaxed text-ink-900">
                “We are a custom design shop just for your special projects, we will do it.”
              </blockquote>
              <p className="mt-5 leading-relaxed text-ink-600">
                Unusual roof shapes, historic metal profiles, a skylight that no longer exists in a catalogue, a parapet detail
                the drawings did not anticipate — bring it to us. Our shop drafts, fabricates and finishes the pieces, and our
                crews install them, so the responsibility for fit and watertightness stays in one pair of hands.
              </p>
              <Button href="/contact" variant="outline" className="mt-8">
                Tell us about your project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
