"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { ExperienceData } from "@/lib/data/resume";
import { createExperience, updateExperience } from "@/app/actions/experience";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** ISO date string -> value for <input type="month"> ("YYYY-MM"). */
function toMonthValue(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 7) : "";
}

/** "YYYY-MM" -> "Jan 2022" for the live preview. */
function formatMonth(value: string): string {
  const d = new Date(`${value}-01T00:00:00`);
  return Number.isNaN(d.getTime())
    ? "…"
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ExperienceForm({ experience }: { experience?: ExperienceData }) {
  const router = useRouter();
  const editing = Boolean(experience);
  const [form, setForm] = React.useState({
    role: experience?.role ?? "",
    company: experience?.company ?? "",
    location: experience?.location ?? "",
    startDate: toMonthValue(experience?.startDate),
    endDate: toMonthValue(experience?.endDate),
    current: experience ? experience.endDate === null : false,
    description: experience?.description ?? "",
    highlights: (experience?.highlights ?? []).join("\n"),
    order: experience?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.current && form.endDate && form.endDate < form.startDate) {
      setError("The end date can't be before the start date.");
      return;
    }
    setPending(true);
    const payload = {
      role: form.role,
      company: form.company,
      location: form.location,
      startDate: form.startDate,
      endDate: form.current ? "" : form.endDate,
      description: form.description,
      highlights: form.highlights
        .split("\n")
        .map((h) => h.trim())
        .filter(Boolean),
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateExperience(experience!._id, payload)
      : await createExperience(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/experience");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="role">Role / Job title</Label>
          <Input id="role" required placeholder="Full-stack Developer"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" required placeholder="Acme Inc."
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" placeholder="Accra, Ghana · Remote"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start date</Label>
          <Input id="startDate" type="month" required value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate">End date</Label>
          {form.current ? (
            <div className="flex h-10 items-center rounded-md border border-input bg-secondary px-3 text-sm font-medium text-primary">
              Present
            </div>
          ) : (
            <Input id="endDate" type="month" value={form.endDate}
              min={form.startDate || undefined}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          )}
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) =>
                // Clear any picked end date so a stale value can never be
                // submitted alongside "Present".
                setForm({ ...form, current: e.target.checked, endDate: "" })
              }
              className="h-4 w-4 accent-[hsl(var(--primary))]"
            />
            I currently work here
          </label>
        </div>
      </div>

      {form.startDate && (
        <p className="rounded-md bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
          Will appear on your site as:{" "}
          <span className="font-medium text-foreground">
            {formatMonth(form.startDate)} —{" "}
            {form.current || !form.endDate ? "Present" : formatMonth(form.endDate)}
          </span>
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={3}
          placeholder="What you did in this role…"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="highlights">Highlights</Label>
        <Textarea id="highlights" rows={4}
          placeholder={"One highlight per line, e.g.\nShipped the new checkout flow\nReduced page load time by 40%"}
          value={form.highlights}
          onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
        <p className="text-xs text-muted-foreground">
          One bullet point per line. Shown as a list under the role.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="order">Order</Label>
        <Input id="order" type="number" value={form.order}
          onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
        <p className="text-xs text-muted-foreground">
          Lower numbers appear first.
        </p>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create experience"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/experience")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
