import { notFound } from "next/navigation";
import { getServiceById } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ServiceForm } from "@/components/admin/service-form";

export const metadata = { title: "Edit service" };

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Edit service" description={service.title} />
      <FormShell><ServiceForm service={service} /></FormShell>
    </div>
  );
}
