"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { TechnologyData } from "@/lib/data/resume";
import { createTechnology, updateTechnology } from "@/app/actions/technologies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function TechnologyForm({
  technology,
  categories = [],
}: {
  technology?: TechnologyData;
  /** Existing categories, offered as datalist suggestions. */
  categories?: string[];
}) {
  const router = useRouter();
  const editing = Boolean(technology);
  const [form, setForm] = React.useState({
    name: technology?.name ?? "",
    category: technology?.category ?? "",
    order: technology?.order ?? 0,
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
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateTechnology(technology!._id, payload)
      : await createTechnology(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/technologies");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required placeholder="Next.js"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input id="category" required list="tech-categories"
            placeholder="Frontend, Backend, Database…"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <datalist id="tech-categories">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <p className="text-xs text-muted-foreground">
            Technologies are grouped by category on the public site.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="order">Order</Label>
        <Input id="order" type="number" value={form.order}
          onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
        <p className="text-xs text-muted-foreground">
          Lower numbers appear first within their category.
        </p>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create technology"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/technologies")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
