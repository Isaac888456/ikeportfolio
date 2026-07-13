import { notFound } from "next/navigation";

import { getProjectById } from "@/lib/data/projects";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ProjectForm } from "@/components/admin/project-form";

export const metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Edit project" description={project.title} />
      <FormShell className="max-w-3xl"><ProjectForm project={project} /></FormShell>
    </div>
  );
}
