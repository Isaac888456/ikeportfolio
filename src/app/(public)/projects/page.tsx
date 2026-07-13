import type { Metadata } from "next";

import { getAllProjects, getProjectCategories } from "@/lib/data/projects";
import { SectionHeading } from "@/components/section-heading";
import { ProjectFilter } from "@/components/projects/project-filter";
import { WhatsAppFab } from "@/components/whatsapp-fab";


// Re-fetch from MongoDB at most once per minute (ISR).
export const revalidate = 60;
export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of projects I've designed, built, and shipped.",
};

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    getAllProjects(),
    getProjectCategories(),
  ]);

  return (
    <div className="container py-20">
      <WhatsAppFab />
      <SectionHeading
        eyebrow="Work"
        title="Projects"
        description="Everything I've built and made public — filter by what you're looking for."
      />

      <div className="mt-10">
        {projects.length === 0 ? (
          <p className="text-muted-foreground">
            Projects will appear here once they&apos;re added.
          </p>
        ) : (
          <ProjectFilter projects={projects} categories={categories} />
        )}
      </div>
    </div>
  );
}
