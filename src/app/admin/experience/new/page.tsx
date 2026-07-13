import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ExperienceForm } from "@/components/admin/experience-form";

export const metadata = { title: "New experience" };

export default function NewExperiencePage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New experience" />
      <FormShell><ExperienceForm /></FormShell>
    </div>
  );
}
