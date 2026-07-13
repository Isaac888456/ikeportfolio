import { notFound } from "next/navigation";

import { getEducationById } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { EducationForm } from "@/components/admin/education-form";

export const metadata = { title: "Edit education" };

export default async function EditEducationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const education = await getEducationById(id);
  if (!education) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Edit education"
        description={`${education.degree} · ${education.institution}`}
      />
      <FormShell><EducationForm education={education} /></FormShell>
    </div>
  );
}
