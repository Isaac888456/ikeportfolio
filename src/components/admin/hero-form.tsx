"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";

import type { ProfileData } from "@/lib/data/profile";
import { updateProfile } from "@/app/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function HeroForm({ profile }: { profile: ProfileData | null }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    heroBadge: profile?.heroBadge ?? "Available for work",
    heroHeadline: profile?.heroHeadline ?? "",
    heroHighlight: profile?.heroHighlight ?? "",
    heroSubheading: profile?.heroSubheading ?? "",
    availableForWork: profile?.availableForWork ?? true,
  });
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const result = await updateProfile(form);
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
      <div className="space-y-2">
        <Label htmlFor="heroBadge">Badge text</Label>
        <Input id="heroBadge" value={form.heroBadge}
          onChange={(e) => setForm({ ...form, heroBadge: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="heroHeadline">Headline</Label>
        <Input id="heroHeadline" value={form.heroHeadline}
          placeholder="I build reliable web systems,"
          onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="heroHighlight">Highlighted line</Label>
        <Input id="heroHighlight" value={form.heroHighlight}
          placeholder="from database to interface."
          onChange={(e) => setForm({ ...form, heroHighlight: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="heroSubheading">Subheading</Label>
        <Input id="heroSubheading" value={form.heroSubheading}
          onChange={(e) => setForm({ ...form, heroSubheading: e.target.value })} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-[hsl(var(--primary))]"
          checked={form.availableForWork}
          onChange={(e) => setForm({ ...form, availableForWork: e.target.checked })} />
        Available for work
      </label>

      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={status === "saving"}>
        {status === "saving" && <Loader2 className="animate-spin" />}
        {status === "saved" && <Check />}
        {status === "saved" ? "Saved" : "Save"}
      </Button>
    </form>
  );
}
