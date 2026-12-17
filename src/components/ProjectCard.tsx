import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSector } from "@/data/site";
import { getService } from "@/data/services";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

/** Portfolio card with the sector badge, related services and a link to the case study. */
export function ProjectCard({ project, priority = false, className }: ProjectCardProps) {
  const sector = getSector(project.sector);
  const related = project.services.map((slug) => getService(slug)).filter((s) => s !== undefined);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border border-ink-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/10",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-ink-950/85 px-2.5 py-1 text-xs font-semibold tracking-wide text-white uppercase">
          {sector.shortName}
        </span>
        {project.isPlaceholder && (
          <span className="absolute top-3 right-3 rounded-sm bg-brand-500 px-2.5 py-1 text-xs font-bold tracking-wide text-ink-950 uppercase">
            Sample
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight font-bold tracking-wide text-ink-950 uppercase transition-colors group-hover:text-brand-700">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 leading-relaxed text-ink-500">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services performed">
          {related.map((s) => (
            <li key={s!.slug} className="rounded-sm bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-700">
              {s!.shortName ?? s!.name}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-900">
          View project
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
