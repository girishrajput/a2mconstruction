import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Post } from "@/data/posts";
import { formatDate } from "@/lib/utils";

type PostCardProps = {
  post: Post;
  /** Larger layout for the lead article */
  featured?: boolean;
  priority?: boolean;
  className?: string;
};

/** News card: image, category, date, reading time, title and excerpt. */
export function PostCard({ post, featured = false, priority = false, className }: PostCardProps) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border border-ink-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/10",
        className,
      )}
    >
      <div className={`relative overflow-hidden bg-ink-900 ${featured ? "aspect-[21/9]" : "aspect-[16/9]"}`}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority={priority}
          sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-ink-950/85 px-2.5 py-1 text-xs font-semibold tracking-wide text-white uppercase">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-ink-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden> · </span>
          {post.readingMinutes} min read
        </p>
        <h3
          className={cn(
            "mt-2 font-bold tracking-wide text-ink-950 uppercase transition-colors group-hover:text-brand-700",
            featured ? "font-display text-3xl leading-tight" : "font-display text-2xl leading-tight",
          )}
        >
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-ink-500">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-900">
          Read article
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
