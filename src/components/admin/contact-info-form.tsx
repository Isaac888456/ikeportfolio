"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";

import type { ProfileData } from "@/lib/data/profile";
import { updateProfile } from "@/app/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ContactInfoForm({ profile }: { profile: ProfileData | null }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    email: profile?.email ?? "",
    phone: profile?.phone ?? "",
    location: profile?.location ?? "",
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
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" value={form.phone}
          placeholder="+233 …"
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" value={form.location}
          placeholder="Accra, Ghana"
          onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <p className="text-xs text-muted-foreground">
          Used for the contact page map (no API key required).
        </p>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={status === "saving"}>
        {status === "saving" && <Loader2 className="animate-spin" />}
        {status === "saved" && <Check />}
        {status === "saved" ? "Saved" : "Save"}
      </Button>
    </form>
  );
}
