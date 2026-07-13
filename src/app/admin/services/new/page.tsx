import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ServiceForm } from "@/components/admin/service-form";

export const metadata = { title: "New service" };

export default function NewServicePage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New service" />
      <FormShell><ServiceForm /></FormShell>
    </div>
  );
}
