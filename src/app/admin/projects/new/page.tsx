import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ProjectForm } from "@/components/admin/project-form";

export const metadata = { title: "New project" };

export default function NewProjectPage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New project" />
      <FormShell className="max-w-3xl"><ProjectForm /></FormShell>
    </div>
  );
}
