import { notFound } from "next/navigation";
import { getSkillById } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { SkillForm } from "@/components/admin/skill-form";

export const metadata = { title: "Edit skill" };

export default async function EditSkillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const skill = await getSkillById(id);
  if (!skill) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Edit skill" description={skill.name} />
      <FormShell><SkillForm skill={skill} /></FormShell>
    </div>
  );
}
