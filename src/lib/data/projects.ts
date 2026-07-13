import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { Project } from "@/models/Project";

export interface ProjectData {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string;
  images: string[];
  category: string;
  tags: string[];
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

const publishedFilter = { published: true } as const;
const sort = { order: 1, createdAt: -1 } as const;

export async function getAllProjects(): Promise<ProjectData[]> {
  await connectToDatabase();
  const docs = await Project.find(publishedFilter).sort(sort).lean();
  return serialize(docs) as ProjectData[];
}

export async function getFeaturedProjects(limit = 3): Promise<ProjectData[]> {
  await connectToDatabase();
  const docs = await Project.find({ ...publishedFilter, featured: true })
    .sort(sort)
    .limit(limit)
    .lean();
  return serialize(docs) as ProjectData[];
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectData | null> {
  await connectToDatabase();
  const doc = await Project.findOne({ slug, ...publishedFilter }).lean();
  return doc ? (serialize(doc) as ProjectData) : null;
}

export async function getProjectSlugs(): Promise<string[]> {
  await connectToDatabase();
  const docs = await Project.find(publishedFilter).select("slug").lean();
  return docs.map((d) => (d as unknown as { slug: string }).slug);
}

/** Distinct categories across published projects, for the filter bar. */
export async function getProjectCategories(): Promise<string[]> {
  await connectToDatabase();
  const categories = await Project.distinct("category", publishedFilter);
  return (categories as string[]).sort();
}

/** All projects including drafts — admin only. */
export async function getAllProjectsAdmin(): Promise<ProjectData[]> {
  await connectToDatabase();
  const docs = await Project.find().sort(sort).lean();
  return serialize(docs) as ProjectData[];
}

export async function getProjectById(id: string): Promise<ProjectData | null> {
  await connectToDatabase();
  const doc = await Project.findById(id).lean();
  return doc ? (serialize(doc) as ProjectData) : null;
}
