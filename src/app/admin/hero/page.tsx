import { getProfile } from "@/lib/data/profile";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { HeroForm } from "@/components/admin/hero-form";

export const metadata = { title: "Hero" };

export default async function AdminHeroPage() {
  const profile = await getProfile();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Hero section" description="The headline visitors see first." />
      <FormShell><HeroForm profile={profile} /></FormShell>
    </div>
  );
}
