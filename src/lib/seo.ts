import type { Metadata } from "next";
import { site } from "@/data/site";

type PageSeoInput = {
  title: string;
  description: string;
  /** Site-relative path, e.g. /services/roofing */
  path: string;
  /** Optional override for the social card image */
  image?: string;
  imageAlt?: string;
  /** Article pages set this so Open Graph uses the article type */
  article?: boolean;
  publishedTime?: string;
  /** Real pixel size of the social image when it is not the default 1200×630 card */
  imageWidth?: number;
  imageHeight?: number;
};

/** Build page-level metadata (title, description, canonical, Open Graph, Twitter). */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  article = false,
  publishedTime,
  imageWidth = 1200,
  imageHeight = 630,
}: PageSeoInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const image_path = image ?? site.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      url,
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      images: [{ url: image_path, width: imageWidth, height: imageHeight, alt: imageAlt ?? `${site.name} — ${site.tagline}` }],
      ...(article && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image_path],
    },
  };
}
