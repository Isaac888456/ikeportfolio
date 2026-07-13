import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { EducationForm } from "@/components/admin/education-form";

export const metadata = { title: "New education" };

export default function NewEducationPage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New education" />
      <FormShell><EducationForm /></FormShell>
    </div>
  );
}
