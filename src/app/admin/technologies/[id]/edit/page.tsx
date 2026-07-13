import { notFound } from "next/navigation";

import { getTechnologyById, getTechnologies } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { TechnologyForm } from "@/components/admin/technology-form";

export const metadata = { title: "Edit technology" };

export default async function EditTechnologyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [technology, technologies] = await Promise.all([
    getTechnologyById(id),
    getTechnologies(),
  ]);
  if (!technology) notFound();
  const categories = Array.from(new Set(technologies.map((t) => t.category)));
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Edit technology" description={technology.name} />
      <FormShell>
        <TechnologyForm technology={technology} categories={categories} />
      </FormShell>
    </div>
  );
}
