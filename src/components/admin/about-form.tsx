"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";

import type { ProfileData } from "@/lib/data/profile";
import { updateProfile } from "@/app/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "@/components/admin/media-uploader";

export function AboutForm({ profile }: { profile: ProfileData | null }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    fullName: profile?.fullName ?? "",
    role: profile?.role ?? "",
    tagline: profile?.tagline ?? "",
    bio: (profile?.bio ?? []).join("\n\n"),
    yearsExperience: profile?.yearsExperience ?? 0,
    avatarUrl: profile?.avatarUrl ?? "",
  });
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const result = await updateProfile({
      fullName: form.fullName,
      role: form.role,
      tagline: form.tagline,
      bio: form.bio.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
      yearsExperience: Number(form.yearsExperience) || 0,
      avatarUrl: form.avatarUrl,
    });
    if (result.success) {
      setStatus("saved");
      router.refresh();
      setTimeout(() => setStatus("idle"), 1800);
    } else {
      setStatus("idle");
      setError(result.error ?? "Could not save.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role / title</Label>
          <Input id="role" value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tagline">Tagline</Label>
        <Input id="tagline" value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio (separate paragraphs with a blank line)</Label>
        <Textarea id="bio" rows={6} value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="yearsExperience">Years of experience</Label>
        <Input id="yearsExperience" type="number" className="w-32"
          value={form.yearsExperience}
          onChange={(e) =>
            setForm({ ...form, yearsExperience: Number(e.target.value) })
          } />
      </div>

      <MediaUploader
        label="Avatar / photo"
        value={form.avatarUrl}
        onChange={(url) => setForm({ ...form, avatarUrl: url })}
        folder="inkg-portfolio/profile"
      />

      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={status === "saving"}>
        {status === "saving" && <Loader2 className="animate-spin" />}
        {status === "saved" && <Check />}
        {status === "saved" ? "Saved" : "Save"}
      </Button>
    </form>
  );
}
