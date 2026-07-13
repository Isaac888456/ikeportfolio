import type { Metadata } from "next";

import { getProfile } from "@/lib/data/profile";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ResumeForm } from "@/components/admin/resume-form";

export const metadata: Metadata = { title: "Resume" };

export default async function AdminResumePage() {
  const profile = await getProfile();

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Resume / CV"
        description="Upload the CV visitors can view and download on the public resume page."
      />
      <FormShell>
        <ResumeForm
          initialUrl={profile?.resumeUrl ?? ""}
          initialFileName={profile?.resumeFileName ?? ""}
          updatedAt={profile?.resumeUpdatedAt ?? null}
        />
      </FormShell>
    </div>
  );
}
