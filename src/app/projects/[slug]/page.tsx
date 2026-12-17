import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, MapPin } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getProject, projects } from "@/data/projects";
import { getService } from "@/data/services";
import { getSector } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: `/projects/${project.slug}`,
    image: project.image,
    imageAlt: project.imageAlt,
    imageWidth: 1200,
    imageHeight: 900,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sector = getSector(project.sector);
  const servicesPerformed = project.services.map(getService).filter((s) => s !== undefined);
  const moreProjects = projects.filter((p) => p.slug !== project.slug && p.sector === project.sector).slice(0, 3);
  const related = moreProjects.length >= 3 ? moreProjects : projects.filter((p) => p.slug !== project.slug && p.featured).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]}
        title={project.title}
        description={project.summary}
        image={{ src: project.image, alt: project.imageAlt }}
      >
        <Button href="/contact" variant="accent" size="lg">
          Request a Similar Project
        </Button>
      </PageHero>

      {project.isPlaceholder && (
        <div className="bg-brand-100 text-ink-900">
          <Container className="flex py-3 text-sm">
            <p>
              <strong className="font-semibold">Sample case study.</strong> This entry was created for the site build and will be
              replaced with a real A2M Construction project.
            </p>
          </Container>
        </div>
      )}

      <section aria-labelledby="project-details-title" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeader id="project-details-title" eyebrow="Case study" title="Scope of work" />
              <ul className="mt-6 grid gap-3">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-md border border-ink-200 bg-white p-4 text-ink-800">
                    <CircleCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-ink-50 p-6">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">The challenge</h3>
                  <p className="mt-3 leading-relaxed text-ink-700">{project.challenge}</p>
                </div>
                <div className="rounded-lg bg-ink-950 p-6 text-white">
                  <h3 className="font-display text-2xl font-bold tracking-wide uppercase">Our approach</h3>
                  <p className="mt-3 leading-relaxed text-ink-300">{project.solution}</p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">Project details</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold tracking-wide text-ink-500 uppercase">Sector</dt>
                    <dd className="mt-1 text-ink-900">{sector.name}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wide text-ink-500 uppercase">Location</dt>
                    <dd className="mt-1 flex items-start gap-1.5 text-ink-900">
                      <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                      {project.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wide text-ink-500 uppercase">Services performed</dt>
                    <dd className="mt-1">
                      <ul className="space-y-1.5">
                        {servicesPerformed.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} className="font-semibold text-brand-700 underline underline-offset-4">
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6 rounded-lg bg-ink-950 p-6 text-white">
                <p className="text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">Planning similar work?</p>
                <p className="mt-2 leading-relaxed text-ink-300">
                  Tell us about your building and we will put together a scope and estimate.
                </p>
                <Button href="/contact" variant="accent" className="mt-5">
                  Request a Quote
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="more-projects-title" className="bg-ink-50 py-16 sm:py-24">
          <Container>
            <SectionHeader
              id="more-projects-title"
              eyebrow="More work"
              title="More projects"
              action={{ label: "View all projects", href: "/projects" }}
            />
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <li key={other.slug}>
                  <ProjectCard project={other} className="h-full" />
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-semibold text-ink-900 underline decoration-brand-500 underline-offset-4"
              >
                Back to all projects
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
