import { getProfile } from "@/lib/data/profile";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { SocialsForm } from "@/components/admin/socials-form";

export const metadata = { title: "Socials" };

export default async function AdminSocialsPage() {
  const profile = await getProfile();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Social links" description="Where people can find you." />
      <FormShell><SocialsForm profile={profile} /></FormShell>
    </div>
  );
}
