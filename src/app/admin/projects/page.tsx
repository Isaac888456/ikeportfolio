import Link from "next/link";
import { Pencil, Star } from "lucide-react";

import { getAllProjectsAdmin } from "@/lib/data/projects";
import { deleteProject } from "@/app/actions/projects";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Projects" };

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsAdmin();

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Projects"
        description="Create, edit, and organize your work."
        actionHref="/admin/projects/new"
        actionLabel="New project"
      />

      {projects.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          No projects yet. Create your first one.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {projects.map((p) => (
              <li key={p._id} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium">{p.title}</p>
                    {p.featured && (
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    )}
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    {p.category} · /{p.slug}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <PublishToggle id={p._id} published={p.published} />
                  <span className="hidden w-16 text-xs text-muted-foreground sm:block">
                    {p.published ? "Published" : "Draft"}
                  </span>
                </div>
                <Button asChild variant="ghost" size="icon" aria-label="Edit">
                  <Link href={`/admin/projects/${p._id}/edit`}>
                    <Pencil />
                  </Link>
                </Button>
                <DeleteButton action={deleteProject.bind(null, p._id)} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
