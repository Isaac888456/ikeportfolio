"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { TestimonialData } from "@/lib/data/testimonials";
import { createTestimonial, updateTestimonial } from "@/app/actions/testimonials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "@/components/admin/media-uploader";

export function TestimonialForm({
  testimonial,
}: {
  testimonial?: TestimonialData;
}) {
  const router = useRouter();
  const editing = Boolean(testimonial);
  const [form, setForm] = React.useState({
    name: testimonial?.name ?? "",
    role: testimonial?.role ?? "",
    company: testimonial?.company ?? "",
    quote: testimonial?.quote ?? "",
    avatarUrl: testimonial?.avatarUrl ?? "",
    published: testimonial?.published ?? true,
    order: testimonial?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const payload = {
      name: form.name,
      role: form.role,
      company: form.company,
      quote: form.quote,
      avatarUrl: form.avatarUrl,
      published: form.published,
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateTestimonial(testimonial!._id, payload)
      : await createTestimonial(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/testimonials");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quote">Testimonial</Label>
        <Textarea id="quote" required rows={4} value={form.quote}
          onChange={(e) => setForm({ ...form, quote: e.target.value })} />
      </div>

      <MediaUploader
        label="Avatar"
        value={form.avatarUrl}
        onChange={(url) => setForm({ ...form, avatarUrl: url })}
        folder="inkg-portfolio/testimonials"
      />

      <div className="flex flex-wrap items-end gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-[hsl(var(--primary))]"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })} />
          Published
        </label>
        <div className="space-y-2">
          <Label htmlFor="order">Order</Label>
          <Input id="order" type="number" className="w-24" value={form.order}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Create testimonial"}
        </Button>
        <Button type="button" variant="outline"
          onClick={() => router.push("/admin/testimonials")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
