import { getProfile } from "@/lib/data/profile";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { ContactInfoForm } from "@/components/admin/contact-info-form";

export const metadata = { title: "Contact" };

export default async function AdminContactPage() {
  const profile = await getProfile();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Contact information" description="Email, phone, and location." />
      <FormShell><ContactInfoForm profile={profile} /></FormShell>
    </div>
  );
}
