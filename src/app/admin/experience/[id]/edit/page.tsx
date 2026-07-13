import { notFound } from "next/navigation";

import { getExperienceById } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ExperienceForm } from "@/components/admin/experience-form";

export const metadata = { title: "Edit experience" };

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const experience = await getExperienceById(id);
  if (!experience) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Edit experience"
        description={`${experience.role} · ${experience.company}`}
      />
      <FormShell><ExperienceForm experience={experience} /></FormShell>
    </div>
  );
}
