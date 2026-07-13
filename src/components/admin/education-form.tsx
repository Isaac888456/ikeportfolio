"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { EducationData } from "@/lib/data/resume";
import { createEducation, updateEducation } from "@/app/actions/education";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

export function EducationForm({ education }: { education?: EducationData }) {
  const router = useRouter();
  const editing = Boolean(education);
  const [form, setForm] = React.useState({
    institution: education?.institution ?? "",
    degree: education?.degree ?? "",
    field: education?.field ?? "",
    startDate: toMonthValue(education?.startDate),
    endDate: toMonthValue(education?.endDate),
    ongoing: education ? education.endDate === null : false,
    description: education?.description ?? "",
    order: education?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.ongoing && form.endDate && form.endDate < form.startDate) {
      setError("The end date can't be before the start date.");
      return;
    }
    setPending(true);
    const payload = {
      institution: form.institution,
      degree: form.degree,
      field: form.field,
      startDate: form.startDate,
      endDate: form.ongoing ? "" : form.endDate,
      description: form.description,
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateEducation(education!._id, payload)
      : await createEducation(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/education");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="institution">Institution</Label>
        <Input id="institution" required placeholder="University of Ghana"
          value={form.institution}
          onChange={(e) => setForm({ ...form, institution: e.target.value })} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="degree">Degree</Label>
          <Input id="degree" required placeholder="BSc"
            value={form.degree}
            onChange={(e) => setForm({ ...form, degree: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="field">Field of study</Label>
          <Input id="field" placeholder="Computer Science"
            value={form.field}
            onChange={(e) => setForm({ ...form, field: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start date</Label>
          <Input id="startDate" type="month" required value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate">End date</Label>
          {form.ongoing ? (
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
              checked={form.ongoing}
              onChange={(e) =>
                // Clear any picked end date so a stale value can never be
                // submitted alongside "Present".
                setForm({ ...form, ongoing: e.target.checked, endDate: "" })
              }
              className="h-4 w-4 accent-[hsl(var(--primary))]"
            />
            Still studying here
          </label>
        </div>
      </div>

      {form.startDate && (
        <p className="rounded-md bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
          Will appear on your site as:{" "}
          <span className="font-medium text-foreground">
            {formatMonth(form.startDate)} —{" "}
            {form.ongoing || !form.endDate ? "Present" : formatMonth(form.endDate)}
          </span>
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={3}
          placeholder="Honors, focus areas, notable coursework…"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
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
          {editing ? "Save changes" : "Create entry"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/education")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
