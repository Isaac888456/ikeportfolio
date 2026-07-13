import { getTechnologies } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { TechnologyForm } from "@/components/admin/technology-form";

export const metadata = { title: "New technology" };

export default async function NewTechnologyPage() {
  const technologies = await getTechnologies();
  const categories = Array.from(new Set(technologies.map((t) => t.category)));
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New technology" />
      <FormShell><TechnologyForm categories={categories} /></FormShell>
    </div>
  );
}
