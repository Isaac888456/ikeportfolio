import Image from "next/image";
import { ImageOff } from "lucide-react";

import { getProfile } from "@/lib/data/profile";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { AboutForm } from "@/components/admin/about-form";

export const metadata = { title: "About" };

export default async function AdminAboutPage() {
  const profile = await getProfile();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="About section" description="Your bio and profile details." />

      {/* Current profile card — how the saved avatar looks right now. */}
      <div className="mb-6 flex max-w-2xl items-center gap-4 rounded-xl border border-border bg-card p-4">
        {profile?.avatarUrl ? (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-primary/30">
            <Image
              src={profile.avatarUrl}
              alt={profile.fullName}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground">
            <ImageOff className="h-6 w-6" />
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate font-display font-semibold">
            {profile?.fullName ?? "No profile yet"}
          </p>
          <p className="truncate text-sm text-muted-foreground">
            {profile?.role ?? ""}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {profile?.avatarUrl
              ? "This photo is shown in the About section of your site."
              : "No photo yet — upload one below and save."}
          </p>
        </div>
      </div>

      <FormShell><AboutForm profile={profile} /></FormShell>
    </div>
  );
}
