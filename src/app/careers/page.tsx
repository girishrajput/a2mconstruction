import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { CareerBoard } from "@/components/CareerBoard";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers at A2M Construction | Union Trades Jobs in Encino",
  description:
    "Join A2M Construction Inc. in Encino, CA: Union careers for roofing, waterproofing, sheet metal and glazing craftsmen, plus estimating roles across Los Angeles.",
  path: "/careers",
  image: "/images/careers.jpg",
  imageAlt: "Placeholder photo of construction careers at A2M Construction",
  imageWidth: 1200,
  imageHeight: 800,
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        title="Build your career with A2M"
        description="We are always interested in skilled craftsmen and women who take pride in their work. Our field teams are Union crews, trained by the manufacturers whose systems they install, working on commercial, industrial, institutional and public works projects across Los Angeles."
        image={{ src: "/images/careers.jpg", alt: "Placeholder photo of construction careers at A2M Construction" }}
      />

      <section aria-labelledby="openings-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="openings-title"
            eyebrow="Careers"
            title="Open positions"
            description="Choose a position to start your application. Don't see your trade? Send a general application and tell us what you do."
          />
          <div className="mt-12">
            <CareerBoard />
          </div>
        </Container>
      </section>

      <CtaBand
        title="Prefer to talk to a person?"
        description="Call the office in Encino during business hours and ask for the hiring team. We are happy to answer questions about the work, the Union membership and the projects."
      />
    </>
  );
}
