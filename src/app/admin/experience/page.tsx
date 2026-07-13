import Link from "next/link";
import { Pencil } from "lucide-react";

import { getExperiences } from "@/lib/data/resume";
import { deleteExperience } from "@/app/actions/experience";
import { formatDateRange } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Experience" };

export default async function AdminExperiencePage() {
  const experiences = await getExperiences();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Experience"
        description="Roles shown in the “Where I've worked” timeline on the home page."
        actionHref="/admin/experience/new"
        actionLabel="New experience"
      />
      {experiences.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          No experience entries yet.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {experiences.map((exp) => (
              <li key={exp._id} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {exp.role}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {exp.company}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDateRange(exp.startDate, exp.endDate)}
                    {exp.location ? ` · ${exp.location}` : ""}
                    {exp.highlights.length > 0
                      ? ` · ${exp.highlights.length} highlight${exp.highlights.length > 1 ? "s" : ""}`
                      : ""}
                  </p>
                </div>
                <Button asChild variant="ghost" size="icon" aria-label="Edit">
                  <Link href={`/admin/experience/${exp._id}/edit`}><Pencil /></Link>
                </Button>
                <DeleteButton
                  action={deleteExperience.bind(null, exp._id)}
                  title="Delete this experience?"
                  confirmText={`“${exp.role} · ${exp.company}” will be removed from your portfolio. This action can't be undone.`}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
