"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";

import type { SettingsData } from "@/lib/data/settings";
import { updateSettings } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "@/components/admin/media-uploader";

export function SettingsForm({ settings }: { settings: SettingsData | null }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    siteTitle: settings?.siteTitle ?? "INKG Portfolio",
    siteDescription: settings?.siteDescription ?? "",
    keywords: (settings?.keywords ?? []).join(", "),
    ogImage: settings?.ogImage ?? "",
    footerText: settings?.footerText ?? "",
    maintenanceMode: settings?.maintenanceMode ?? false,
  });
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const result = await updateSettings({
      siteTitle: form.siteTitle,
      siteDescription: form.siteDescription,
      keywords: form.keywords.split(",").map((s) => s.trim()).filter(Boolean),
      ogImage: form.ogImage,
      footerText: form.footerText,
      maintenanceMode: form.maintenanceMode,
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
      <div className="space-y-2">
        <Label htmlFor="siteTitle">Site title</Label>
        <Input id="siteTitle" value={form.siteTitle}
          onChange={(e) => setForm({ ...form, siteTitle: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="siteDescription">Meta description</Label>
        <Textarea id="siteDescription" rows={2} value={form.siteDescription}
          onChange={(e) =>
            setForm({ ...form, siteDescription: e.target.value })
          } />
      </div>
      <div className="space-y-2">
        <Label htmlFor="keywords">Keywords (comma-separated)</Label>
        <Input id="keywords" value={form.keywords}
          onChange={(e) => setForm({ ...form, keywords: e.target.value })} />
      </div>

      <MediaUploader
        label="Social share image (OG)"
        value={form.ogImage}
        onChange={(url) => setForm({ ...form, ogImage: url })}
        folder="inkg-portfolio/site"
      />

      <div className="space-y-2">
        <Label htmlFor="footerText">Footer note</Label>
        <Input id="footerText" value={form.footerText}
          onChange={(e) => setForm({ ...form, footerText: e.target.value })} />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-[hsl(var(--primary))]"
          checked={form.maintenanceMode}
          onChange={(e) =>
            setForm({ ...form, maintenanceMode: e.target.checked })
          } />
        Maintenance mode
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
