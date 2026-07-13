"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";

import type { ProfileData } from "@/lib/data/profile";
import { updateProfile } from "@/app/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SocialsForm({ profile }: { profile: ProfileData | null }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    github: profile?.socials?.github ?? "",
    linkedin: profile?.socials?.linkedin ?? "",
    twitter: profile?.socials?.twitter ?? "",
    whatsapp: profile?.socials?.whatsapp ?? "",
  });
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const result = await updateProfile({ socials: form });
    if (result.success) {
      setStatus("saved");
      router.refresh();
      setTimeout(() => setStatus("idle"), 1800);
    } else {
      setStatus("idle");
      setError(result.error ?? "Could not save.");
    }
  }

  const fields: [keyof typeof form, string, string][] = [
    ["github", "GitHub URL", "https://github.com/username"],
    ["linkedin", "LinkedIn URL", "https://linkedin.com/in/username"],
    ["twitter", "Twitter / X URL", "https://x.com/username"],
    ["whatsapp", "WhatsApp number", "+233551234567"],
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {fields.map(([key, label, placeholder]) => (
        <div className="space-y-2" key={key}>
          <Label htmlFor={key}>{label}</Label>
          <Input id={key} value={form[key]} placeholder={placeholder}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        </div>
      ))}

      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={status === "saving"}>
        {status === "saving" && <Loader2 className="animate-spin" />}
        {status === "saved" && <Check />}
        {status === "saved" ? "Saved" : "Save"}
      </Button>
    </form>
  );
}
