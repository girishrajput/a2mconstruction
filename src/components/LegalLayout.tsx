import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import type { LegalPage } from "@/data/legal";

/** Shared layout for the Privacy Policy and Terms of Use pages. */
export function LegalLayout({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: page.title }]} title={page.title} description={page.intro} />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.15em] text-ink-500 uppercase">Last updated {page.updated}</p>
            {page.sections.map((section) => (
              <section key={section.heading} className="mt-10 first:mt-8">
                <h2 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-ink-700">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-3 space-y-2">
                    {section.list.map((item) => (
                      <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-700">
                        <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
