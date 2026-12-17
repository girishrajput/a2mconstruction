import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/PostCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "News & Building Envelope Insights | A2M Construction",
  description:
    "Maintenance guides, glazing guides and industry news from A2M Construction: practical advice on roofing, waterproofing, sheet metal and building envelopes.",
  path: "/news",
  image: "/images/news/building-envelope.jpg",
  imageAlt: "Placeholder illustration for A2M Construction news and insights",
  imageWidth: 1200,
  imageHeight: 675,
});

export default function NewsPage() {
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
        title="News & insights"
        description="Maintenance guides, glazing guides and industry insights from our crews, estimators and Roof Service Department — written for building owners and facility managers."
      />

      <section aria-labelledby="articles-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeader
            id="articles-title"
            eyebrow="Latest"
            title="Recent articles"
            description="Short, practical articles on keeping commercial, industrial and institutional buildings weathertight."
          />
          <div className="mt-12">
            <PostCard post={lead} featured priority />
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} className="h-full" />
              </li>
            ))}
            {/* Sixth tile keeps the grid even and gives readers a next step. */}
            <li>
              <Link
                href="/contact"
                className="group flex h-full flex-col justify-between rounded-lg border border-ink-200 bg-ink-900 p-6 text-white transition duration-200 hover:-translate-y-1 hover:border-brand-500 sm:p-8"
              >
                <div>
                  <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">
                    <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
                    Suggest a topic
                  </p>
                  <p className="mt-4 font-display text-2xl leading-tight font-bold tracking-wide uppercase">
                    What should we write about next?
                  </p>
                  <p className="mt-3 leading-relaxed text-ink-300">
                    Tell us what you would like to understand better and our team will cover it — for example roof maintenance
                    schedules, cool roof requirements, skylight replacement or waterproofing a deck.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                  Send us your idea
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Have a question about your building?"
        description="If you would like us to cover a topic, or you need an answer today, call the office or send us a message. We answer the phone."
      />
    </>
  );
}
