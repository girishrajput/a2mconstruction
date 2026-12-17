import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Commercial Construction Projects in Los Angeles | A2M",
  description:
    "Commercial, industrial, institutional and public works projects by A2M Construction: roofing, waterproofing, sheet metal, glazing and interior trade work.",
  path: "/projects",
  image: "/images/projects/curtain-wall.jpg",
  imageAlt: "Placeholder photo of a curtain wall project by A2M Construction",
  imageWidth: 1200,
  imageHeight: 900,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        title="Our Projects"
        description="Roofing, waterproofing, sheet metal, glazing and interior trade work on commercial, industrial, institutional and public works buildings across Los Angeles."
        image={{ src: "/images/projects/curtain-wall.jpg", alt: "Placeholder photo of a curtain wall project by A2M Construction" }}
      />

      <section aria-labelledby="portfolio-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="portfolio-title"
            eyebrow="Portfolio"
            title="Browse the portfolio"
            description="Filter by sector or by the service you need. Every case study lists the scope of work, the challenge and how our crews solved it."
          />
          <div className="mt-12">
            <ProjectExplorer projects={projects} />
          </div>
          <p className="mt-10 border-t border-ink-200 pt-6 text-sm leading-relaxed text-ink-500">
            The projects shown are sample case studies created for the site build so the layout, filters and detail pages can be
            reviewed. They will be replaced with real A2M Construction projects and photographs by Soroush Sabzi before launch.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
