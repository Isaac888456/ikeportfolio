import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { CertificationForm } from "@/components/admin/certification-form";

export const metadata = { title: "New certification" };

export default function NewCertificationPage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New certification" />
      <FormShell><CertificationForm /></FormShell>
    </div>
  );
}
