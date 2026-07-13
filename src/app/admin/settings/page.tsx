import { getSettings } from "@/lib/data/settings";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Website settings" description="Global site metadata and options." />
      <FormShell><SettingsForm settings={settings} /></FormShell>
    </div>
  );
}
