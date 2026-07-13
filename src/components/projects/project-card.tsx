import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { ProjectData } from "@/lib/data/projects";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({
  project,
  className,
}: {
  project: ProjectData;
  className?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="bg-grid flex h-full items-center justify-center">
            <span className="font-display text-5xl font-bold text-primary/30">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
        <Badge className="absolute left-3 top-3 backdrop-blur">
          {project.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight tracking-tight">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {project.summary}
        </p>

        {project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
