"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { sectors, type Sector } from "@/data/site";
import type { Project } from "@/data/projects";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

type SectorFilter = "all" | Sector["slug"];

type ProjectExplorerProps = {
  projects: Project[];
};

/** Client-side filterable portfolio grid: sector buttons + service dropdown. */
export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [sector, setSector] = useState<SectorFilter>("all");
  const [service, setService] = useState("all");

  const visible = projects.filter((project) => {
    const sectorMatch = sector === "all" || project.sector === sector;
    const serviceMatch = service === "all" || project.services.includes(service);
    return sectorMatch && serviceMatch;
  });

  const filtersActive = sector !== "all" || service !== "all";

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
          <FilterButton active={sector === "all"} onClick={() => setSector("all")}>
            All sectors
          </FilterButton>
          {sectors.map((option) => (
            <FilterButton key={option.slug} active={sector === option.slug} onClick={() => setSector(option.slug)}>
              {option.shortName}
            </FilterButton>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="project-service-filter" className="shrink-0 text-sm font-semibold text-ink-700">
            Service
          </label>
          <select
            id="project-service-filter"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="min-h-11 rounded-md border border-ink-300 bg-white px-3 py-2 text-base text-ink-950 shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 focus:outline-none"
          >
            <option value="all">All services</option>
            {services.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.shortName ?? option.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-500" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
        {filtersActive && (
          <>
            {" "}
            ·{" "}
            <button
              type="button"
              onClick={() => {
                setSector("all");
                setService("all");
              }}
              className="font-semibold text-brand-700 underline underline-offset-4"
            >
              Clear filters
            </button>
          </>
        )}
      </p>

      {/* 16 projects: two columns up to xl and four above it keep every row full. */}
      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} className="h-full" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-lg border border-dashed border-ink-300 bg-ink-50 p-8 text-center text-ink-600">
          No projects match this combination yet. Clear the filters to see the full portfolio.
        </p>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-md border-2 px-4 text-sm font-semibold tracking-wide transition-colors",
        active
          ? "border-ink-950 bg-ink-950 text-white"
          : "border-ink-300 bg-white text-ink-800 hover:border-ink-900 hover:text-ink-950",
      )}
    >
      {children}
    </button>
  );
}
