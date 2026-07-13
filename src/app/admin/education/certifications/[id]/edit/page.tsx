import { notFound } from "next/navigation";

import { getCertificationById } from "@/lib/data/resume";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { CertificationForm } from "@/components/admin/certification-form";

export const metadata = { title: "Edit certification" };

export default async function EditCertificationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certification = await getCertificationById(id);
  if (!certification) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Edit certification"
        description={`${certification.name} · ${certification.issuer}`}
      />
      <FormShell><CertificationForm certification={certification} /></FormShell>
    </div>
  );
}
