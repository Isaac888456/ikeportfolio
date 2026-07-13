"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { CertificationData } from "@/lib/data/resume";
import {
  createCertification,
  updateCertification,
} from "@/app/actions/education";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CertificationForm({
  certification,
}: {
  certification?: CertificationData;
}) {
  const router = useRouter();
  const editing = Boolean(certification);
  const [form, setForm] = React.useState({
    name: certification?.name ?? "",
    issuer: certification?.issuer ?? "",
    issueDate: certification?.issueDate
      ? certification.issueDate.slice(0, 7)
      : "",
    credentialUrl: certification?.credentialUrl ?? "",
    order: certification?.order ?? 0,
  });
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const payload = {
      name: form.name,
      issuer: form.issuer,
      issueDate: form.issueDate,
      credentialUrl: form.credentialUrl.trim(),
      order: Number(form.order) || 0,
    };
    const result = editing
      ? await updateCertification(certification!._id, payload)
      : await createCertification(payload);
    setPending(false);
    if (result.success) {
      router.push("/admin/education");
      router.refresh();
    } else setError(result.error ?? "Something went wrong.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Certification name</Label>
        <Input id="name" required placeholder="AWS Certified Developer"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="issuer">Issuer</Label>
          <Input id="issuer" required placeholder="Amazon Web Services"
            value={form.issuer}
            onChange={(e) => setForm({ ...form, issuer: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="issueDate">Issue date</Label>
          <Input id="issueDate" type="month" required value={form.issueDate}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="credentialUrl">Credential URL</Label>
        <Input id="credentialUrl" type="url" inputMode="url"
          placeholder="https://…/verify/abc123"
          value={form.credentialUrl}
          onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} />
        <p className="text-xs text-muted-foreground">
          Optional. Adds a &quot;view credential&quot; link on the public site.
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
          {editing ? "Save changes" : "Create certification"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/admin/education")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
