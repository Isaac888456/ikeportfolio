"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { ProjectData } from "@/lib/data/projects";
import type { ProjectInput } from "@/lib/validations/admin";
import { createProject, updateProject } from "@/app/actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "@/components/admin/media-uploader";
import { GalleryUploader } from "@/components/admin/gallery-uploader";

function toList(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ProjectForm({ project }: { project?: ProjectData }) {
  const router = useRouter();
  const editing = Boolean(project);

  const [form, setForm] = React.useState({
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    summary: project?.summary ?? "",
    content: project?.content ?? "",
    category: project?.category ?? "",
    tags: (project?.tags ?? []).join(", "),
    technologies: (project?.technologies ?? []).join(", "),
    liveUrl: project?.liveUrl ?? "",
    repoUrl: project?.repoUrl ?? "",
    seoTitle: project?.seoTitle ?? "",
    seoDescription: project?.seoDescription ?? "",
    coverImage: project?.coverImage ?? "",
    images: project?.images ?? [],
    featured: project?.featured ?? false,
    published: project?.published ?? true,
    order: project?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const payload: ProjectInput = {
      title: form.title,
      slug: form.slug || undefined,
      summary: form.summary,
      content: form.content,
      category: form.category,
      tags: toList(form.tags),
      technologies: toList(form.technologies),
      liveUrl: form.liveUrl,
      repoUrl: form.repoUrl,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      coverImage: form.coverImage,
      images: form.images,
      featured: form.featured,
      published: form.published,
      order: Number(form.order) || 0,
    };

    const result = editing
      ? await updateProject(project!._id, payload)
      : await createProject(payload);

    setPending(false);
    if (result.success) {
      router.push("/admin/projects");
      router.refresh();
    } else {
      setError(result.error ?? "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            required
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug (optional)</Label>
          <Input
            id="slug"
            placeholder="auto-generated from title"
            value={form.slug}
            onChange={(e) => set("slug", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">Summary</Label>
        <Input
          id="summary"
          required
          value={form.summary}
          onChange={(e) => set("summary", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Description</Label>
        <Textarea
          id="content"
          rows={6}
          placeholder="Separate paragraphs with a blank line."
          value={form.content}
          onChange={(e) => set("content", e.target.value)}
        />
      </div>

      <MediaUploader
        label="Cover image"
        value={form.coverImage}
        onChange={(url) => set("coverImage", url)}
        folder="inkg-portfolio/projects"
      />

      <GalleryUploader
        label="Gallery images"
        value={form.images}
        onChange={(urls) => set("images", urls)}
        folder="inkg-portfolio/projects"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            required
            placeholder="Web App, API, UI/UX…"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="order">Order</Label>
          <Input
            id="order"
            type="number"
            value={form.order}
            onChange={(e) => set("order", Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input
            id="tags"
            value={form.tags}
            onChange={(e) => set("tags", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="technologies">Technologies (comma-separated)</Label>
          <Input
            id="technologies"
            value={form.technologies}
            onChange={(e) => set("technologies", e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="liveUrl">Live URL</Label>
          <Input
            id="liveUrl"
            type="url"
            value={form.liveUrl}
            onChange={(e) => set("liveUrl", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="repoUrl">Repository URL</Label>
          <Input
            id="repoUrl"
            type="url"
            value={form.repoUrl}
            onChange={(e) => set("repoUrl", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4 rounded-lg border border-border/60 p-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          SEO (optional — falls back to title & summary)
        </p>
        <div className="space-y-2">
          <Label htmlFor="seoTitle">Meta title</Label>
          <Input
            id="seoTitle"
            maxLength={70}
            placeholder={form.title || "Custom search-result title"}
            value={form.seoTitle}
            onChange={(e) => set("seoTitle", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="seoDescription">Meta description</Label>
          <Textarea
            id="seoDescription"
            rows={2}
            maxLength={180}
            placeholder={form.summary || "Custom search-result description"}
            value={form.seoDescription}
            onChange={(e) => set("seoDescription", e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[hsl(var(--primary))]"
            checked={form.featured}
            onChange={(e) => set("featured", e.target.checked)}
          />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[hsl(var(--primary))]"
            checked={form.published}
            onChange={(e) => set("published", e.target.checked)}
          />
          Published
        </label>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create project"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/projects")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
