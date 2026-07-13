import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

import {
  getProjectBySlug,
  getProjectSlugs,
} from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppFab } from "@/components/whatsapp-fab";

// Re-fetch from MongoDB at most once per minute (ISR).
export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const title = project.seoTitle || project.title;
  const description = project.seoDescription || project.summary;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="container max-w-4xl py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          image: project.coverImage || undefined,
          keywords: [...project.tags, ...project.technologies].join(", "),
          url: project.liveUrl || undefined,
          dateModified: project.updatedAt,
          author: { "@type": "Person", name: "Isaac Gyasi" },
        }}
      />
      <WhatsAppFab />
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <header className="mt-8">
        <Badge>{project.category}</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink />
                Live site
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild variant="outline">
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                <Github />
                Source
              </a>
            </Button>
          )}
        </div>
      </header>

      <Reveal className="mt-10 overflow-hidden rounded-xl border border-border">
        <div className="relative aspect-[16/9] bg-secondary">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          ) : (
            <div className="bg-grid flex h-full items-center justify-center">
              <span className="font-display text-7xl font-bold text-primary/30">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
        </div>
      </Reveal>

      {project.technologies.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      )}

      {project.content && (
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
          {project.content.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}

      {project.images.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Gallery
          </h2>
          <Reveal>
            <ProjectGallery images={project.images} title={project.title} />
          </Reveal>
        </section>
      )}
    </article>
  );
}
