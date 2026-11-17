import type { MetadataRoute } from "next";
import { LOCATIONS, SITE_URL } from "@/lib/locations";
import { getAllServiceSlugs } from "@/lib/data/services";
import { getAllPostSlugs } from "@/lib/sanity/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entry = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  });

  const pages = ["/about", "/services", "/studio", "/contact", "/careers", "/enquiry", "/blog", "/locations", "/privacy-policy", "/terms-conditions"];

  // blog posts come from Sanity — never let a CMS hiccup break the sitemap
  let posts: string[] = [];
  try {
    posts = await getAllPostSlugs();
  } catch {
    posts = [];
  }

  return [
    entry("", 1),
    ...pages.map((p) => entry(p, 0.7)),
    ...getAllServiceSlugs().map((s) => entry(`/services/${s}`, 0.8)),
    ...LOCATIONS.map((l) => entry(`/locations/${l.slug}`, 0.8)),
    ...posts.map((s) => entry(`/blog/${s}`, 0.6)),
  ];
}
