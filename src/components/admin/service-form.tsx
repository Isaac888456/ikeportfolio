"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { ServiceData } from "@/lib/data/resume";
import { createService, updateService } from "@/app/actions/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const ICON_OPTIONS = [
  "Code2", "Server", "Database", "Palette", "Smartphone", "Cloud",
  "Search", "Gauge", "ShieldCheck", "Layers", "Wrench", "Sparkles",
];

export function ServiceForm({ service }: { service?: ServiceData }) {
  const router = useRouter();
  const editing = Boolean(service);
  const [form, setForm] = React.useState({
    title: service?.title ?? "",
    description: service?.description ?? "",
    icon: service?.icon ?? "Sparkles",
    order: service?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const payload = {
      title: form.title,
      description: form.description,
      icon: form.icon,
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateService(service!._id, payload)
      : await createService(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/services");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" required value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" required rows={3} value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="icon">Icon</Label>
          <select id="icon" value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            {ICON_OPTIONS.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="order">Order</Label>
          <Input id="order" type="number" value={form.order}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create service"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/services")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
