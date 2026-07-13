import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getFeaturedProjects } from "@/lib/data/projects";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Stagger } from "@/components/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects(3);
  if (projects.length === 0) return null;

  return (
    <SectionShell id="projects">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="07 / Work"
          title="Featured projects"
          description="A few things I've designed and built."
        />
        <Button asChild variant="outline">
          <Link href="/projects">
            All projects
            <ArrowRight />
          </Link>
        </Button>
      </div>

      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} className="h-full" />
        ))}
      </Stagger>
    </SectionShell>
  );
}
