import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getService, type Service } from "@/data/services";
import { getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seo.title,
    description: post.seo.description,
    path: `/news/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    article: true,
    publishedTime: post.date,
    imageWidth: 1200,
    imageHeight: 675,
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.relatedServices.map(getService).filter((s): s is Service => s !== undefined);
  const others = posts.filter((p) => p.slug !== post.slug);
  const asidePosts = others.slice(0, 2);
  const morePosts = others.slice(2, 5);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: [`${site.url}${post.image}`],
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": `${site.url}/#business` },
    mainEntityOfPage: `${site.url}/news/${post.slug}`,
    articleSection: post.category,
    inLanguage: "en-US",
  };

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-ink-950 text-white">
          <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0" />
          <Container className="relative py-10 sm:py-14">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: post.title }]} tone="dark" />
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold tracking-wide text-brand-400 uppercase">
                  {post.category}
                  <span aria-hidden className="text-ink-500">
                    ·
                  </span>
                  <time dateTime={post.date} className="text-ink-300 normal-case tracking-normal">
                    {formatDate(post.date)}
                  </time>
                  <span aria-hidden className="text-ink-500">
                    ·
                  </span>
                  <span className="text-ink-300 normal-case tracking-normal">{post.readingMinutes} min read</span>
                </p>
                <h1 className="mt-4 font-display text-4xl leading-[1.05] font-bold tracking-wide uppercase sm:text-5xl">
                  {post.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-ink-300">{post.excerpt}</p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-white/10 shadow-2xl">
                  <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-brand-500" />
                </div>
              </div>
            </div>
          </Container>
        </header>

        <div className="py-12 sm:py-16">
          <Container className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              {post.sections.map((section, index) => (
                <section key={section.heading ?? index} className="mt-10 first:mt-0">
                  {section.heading && (
                    <h2 className="font-display text-3xl leading-tight font-bold tracking-wide text-ink-950 uppercase">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-ink-700">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 space-y-2">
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

              {related.length > 0 && (
                <div className="mt-12 rounded-lg border border-ink-200 bg-ink-50 p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">Talk to a contractor about this</h2>
                  <p className="mt-2 leading-relaxed text-ink-600">
                    Our crews handle these systems every day on buildings across Los Angeles and the San Fernando Valley.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {related.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-ink-300 bg-white px-3 py-1.5 text-sm font-semibold text-ink-800 hover:border-brand-500 hover:text-brand-700"
                        >
                          {service.name}
                          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact" variant="accent" className="mt-6">
                    Request a Quote
                  </Button>
                </div>
              )}
            </div>

            <aside className="mt-12 lg:col-span-4 lg:mt-0">
              <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold tracking-wide text-ink-950 uppercase">More articles</h2>
                <ul className="mt-4 divide-y divide-ink-200">
                  {asidePosts.map((other) => (
                    <li key={other.slug} className="py-3">
                      <Link href={`/news/${other.slug}`} className="group block">
                        <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{other.category}</p>
                        <p className="mt-1 font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{other.title}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/news"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink-900 underline decoration-brand-500 underline-offset-4"
                >
                  All articles
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </Container>
        </div>
      </article>

      <section aria-labelledby="more-news-title" className="bg-ink-50 py-16 sm:py-24">
        <Container>
          <h2 id="more-news-title" className="font-display text-3xl leading-[1.1] font-bold tracking-wide text-ink-950 uppercase sm:text-4xl">
            Keep reading
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {morePosts.map((other) => (
              <li key={other.slug}>
                <PostCard post={other} className="h-full" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
      <JsonLd id="article-jsonld" data={articleSchema} />
    </>
  );
}
