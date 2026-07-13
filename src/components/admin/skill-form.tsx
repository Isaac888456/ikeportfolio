"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { SkillData } from "@/lib/data/resume";
import { createSkill, updateSkill } from "@/app/actions/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SkillForm({ skill }: { skill?: SkillData }) {
  const router = useRouter();
  const editing = Boolean(skill);
  const [form, setForm] = React.useState({
    name: skill?.name ?? "",
    category: skill?.category ?? "",
    level: skill?.level ?? 80,
    order: skill?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const payload = {
      name: form.name,
      category: form.category,
      level: Number(form.level),
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateSkill(skill!._id, payload)
      : await createSkill(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/skills");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input id="category" required placeholder="Frontend, Backend…"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="level">Proficiency: {form.level}%</Label>
        <input id="level" type="range" min={0} max={100} value={form.level}
          onChange={(e) => setForm({ ...form, level: Number(e.target.value) })}
          className="w-full accent-[hsl(var(--primary))]" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="order">Order</Label>
        <Input id="order" type="number" value={form.order}
          onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create skill"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/skills")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
