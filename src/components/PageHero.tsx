import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  crumbs: Crumb[];
  /** The page's single h1 */
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  /** CTA buttons rendered under the description */
  children?: ReactNode;
};

/** Dark hero band for inner pages: breadcrumbs, h1, intro and an optional image. */
export function PageHero({ crumbs, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand-500/15 blur-3xl"
      />
      <Container className="relative py-10 sm:py-14 lg:py-20">
        <Breadcrumbs items={crumbs} tone="dark" />
        <div className={cn("mt-8 grid gap-10 lg:grid-cols-12 lg:items-center", image && "lg:gap-12")}>
          <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-wide uppercase sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300 sm:text-xl">{description}</p>
            )}
            {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
          </div>
          {image && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 shadow-2xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-brand-500" />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
