import Link from "next/link";
import { Pencil } from "lucide-react";

import { getSkills } from "@/lib/data/resume";
import { deleteSkill } from "@/app/actions/skills";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Skills" };

export default async function AdminSkillsPage() {
  const skills = await getSkills();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Skills" actionHref="/admin/skills/new" actionLabel="New skill" />
      {skills.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">No skills yet.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {skills.map((s) => (
              <li key={s._id} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.category} · {s.level}%</p>
                </div>
                <Button asChild variant="ghost" size="icon" aria-label="Edit">
                  <Link href={`/admin/skills/${s._id}/edit`}><Pencil /></Link>
                </Button>
                <DeleteButton action={deleteSkill.bind(null, s._id)} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
