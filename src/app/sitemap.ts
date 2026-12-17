import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://a2mconstruction.com";
const url = (path: string) => `${BASE_URL.replace(/\/+$/, "")}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
    { path: "/clients", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
    { path: "/news", priority: 0.6, changeFrequency: "weekly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-of-use", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticPages.map((page) => ({ url: url(page.path), priority: page.priority, changeFrequency: page.changeFrequency })),
    ...services.map((service) => ({ url: url(`/services/${service.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    ...projects.map((project) => ({ url: url(`/projects/${project.slug}`), priority: 0.6, changeFrequency: "monthly" as const })),
    ...posts.map((post) => ({
      url: url(`/news/${post.slug}`),
      lastModified: new Date(post.date),
      priority: 0.5,
      changeFrequency: "monthly" as const,
    })),
  ];
}
