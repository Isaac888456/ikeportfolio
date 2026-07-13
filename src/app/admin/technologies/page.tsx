import Link from "next/link";
import { Pencil } from "lucide-react";

import { getTechnologies } from "@/lib/data/resume";
import { deleteTechnology } from "@/app/actions/technologies";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Technologies" };

export default async function AdminTechnologiesPage() {
  const technologies = await getTechnologies();

  // Group by category, preserving order — mirrors the public section.
  const groups = new Map<string, typeof technologies>();
  for (const tech of technologies) {
    const list = groups.get(tech.category) ?? [];
    list.push(tech);
    groups.set(tech.category, list);
  }

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Technologies"
        description="The stack shown in the “Technologies” section, grouped by category."
        actionHref="/admin/technologies/new"
        actionLabel="New technology"
      />

      {technologies.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          No technologies yet.
        </p>
      ) : (
        <div className="space-y-8">
          {Array.from(groups, ([category, items]) => (
            <section key={category}>
              <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {category}
              </h2>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <ul className="divide-y divide-border">
                  {items.map((tech) => (
                    <li key={tech._id} className="flex items-center gap-4 p-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{tech.name}</p>
                      </div>
                      <Button asChild variant="ghost" size="icon" aria-label="Edit">
                        <Link href={`/admin/technologies/${tech._id}/edit`}>
                          <Pencil />
                        </Link>
                      </Button>
                      <DeleteButton
                        action={deleteTechnology.bind(null, tech._id)}
                        title="Delete this technology?"
                        confirmText={`“${tech.name}” will be removed from your stack. This action can't be undone.`}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
