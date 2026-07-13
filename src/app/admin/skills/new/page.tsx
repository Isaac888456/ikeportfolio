import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { SkillForm } from "@/components/admin/skill-form";

export const metadata = { title: "New skill" };

export default function NewSkillPage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New skill" />
      <FormShell><SkillForm /></FormShell>
    </div>
  );
}
