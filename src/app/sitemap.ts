import type { MetadataRoute } from "next";

import { getProjectSlugs } from "@/lib/data/projects";

function baseUrl(): string {
  return (process.env.AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = baseUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  let projectRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getProjectSlugs();
    projectRoutes = slugs.map((slug) => ({
      url: `${base}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  } catch {
    // If the DB is unreachable at build time, ship the static routes.
  }

  return [...staticRoutes, ...projectRoutes];
}
