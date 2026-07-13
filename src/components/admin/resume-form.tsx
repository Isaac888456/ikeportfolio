"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  Loader2,
  FileText,
  ExternalLink,
  Trash2,
  Check,
} from "lucide-react";

import { saveResume, removeResume } from "@/app/actions/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

const ACCEPTED = [".pdf", ".doc", ".docx"];
const MAX_SIZE_MB = 10;

interface ResumeFormProps {
  initialUrl: string;
  initialFileName: string;
  updatedAt: string | null;
}

export function ResumeForm({
  initialUrl,
  initialFileName,
  updatedAt,
}: ResumeFormProps) {
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [busy, setBusy] = React.useState<"upload" | "link" | "remove" | null>(null);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [linkUrl, setLinkUrl] = React.useState("");
  const [confirmRemove, setConfirmRemove] = React.useState(false);
  const [removeError, setRemoveError] = React.useState<string | null>(null);

  const hasResume = Boolean(initialUrl);

  function flashSaved() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function handleFile(file: File) {
    setError(null);

    const ext = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (!ACCEPTED.includes(ext)) {
      setError(`Only ${ACCEPTED.join(", ")} files are accepted.`);
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`The file is too large. Maximum size is ${MAX_SIZE_MB} MB.`);
      return;
    }

    setBusy("upload");
    try {
      // The CV is stored in our own database and served from /api/resume, so
      // viewing and downloading never depend on a third-party host.
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("/api/resume", { method: "POST", body: form });
      const body = await res.json().catch(() => ({}));

      if (res.ok && body.success) {
        flashSaved();
        router.refresh();
      } else {
        setError(body.error ?? "Upload failed. Please try again.");
      }
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function handleLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy("link");
    const url = linkUrl.trim();
    const name = url.split(/[?#]/)[0].split("/").pop() ?? "";
    const result = await saveResume({ resumeUrl: url, resumeFileName: name });
    setBusy(null);
    if (result.success) {
      setLinkUrl("");
      flashSaved();
      router.refresh();
    } else {
      setError(result.error ?? "Could not save the link.");
    }
  }

  async function handleRemove() {
    setBusy("remove");
    setRemoveError(null);
    const result = await removeResume();
    setBusy(null);
    if (result.success) {
      setConfirmRemove(false);
      router.refresh();
    } else {
      setRemoveError(result.error ?? "Could not remove the CV.");
    }
  }

  return (
    <div className="space-y-6">
      {/* Current file */}
      {hasResume ? (
        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-background p-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {initialFileName || "Resume file"}
            </p>
            <p className="text-xs text-muted-foreground">
              {updatedAt
                ? `Updated ${new Date(updatedAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}`
                : "Live on the public resume page"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={initialUrl} target="_blank" rel="noreferrer">
                <ExternalLink />
                View
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setRemoveError(null);
                setConfirmRemove(true);
              }}
              disabled={busy !== null}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 />
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          No CV uploaded yet. Visitors see a &quot;check back soon&quot; notice
          on the resume page until you add one.
        </p>
      )}

      {/* Upload */}
      <div className="space-y-2">
        <Label>{hasResume ? "Replace CV" : "Upload CV"}</Label>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy !== null}
          className="flex w-full flex-col items-center gap-2 rounded-lg border border-dashed border-border px-6 py-8 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:opacity-50"
        >
          {busy === "upload" ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <UploadCloud className="h-6 w-6" />
          )}
          {busy === "upload"
            ? "Uploading…"
            : "Click to choose a PDF or Word document"}
          <span className="text-xs">
            PDF, DOC or DOCX · up to {MAX_SIZE_MB} MB
          </span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(",")}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <p className="text-xs text-muted-foreground">
          PDF is recommended — visitors can read it right on the resume page
          before downloading.
        </p>
      </div>

      {/* Link fallback */}
      <form onSubmit={handleLink} className="space-y-2">
        <Label htmlFor="resumeUrl">…or paste a public link</Label>
        <div className="flex gap-2">
          <Input
            id="resumeUrl"
            type="url"
            inputMode="url"
            placeholder="https://…/isaac-gyasi-cv.pdf"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
          />
          <Button type="submit" variant="outline" disabled={!linkUrl.trim() || busy !== null}>
            {busy === "link" && <Loader2 className="animate-spin" />}
            Save link
          </Button>
        </div>
      </form>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {saved && (
        <p className="flex items-center gap-1.5 text-sm text-primary">
          <Check className="h-4 w-4" />
          Saved — your CV is live on the resume page.
        </p>
      )}

      <ConfirmDialog
        open={confirmRemove}
        title="Remove your CV?"
        description="The resume page will show a “not available yet” notice until you upload a new file."
        confirmLabel="Remove"
        destructive
        pending={busy === "remove"}
        error={removeError}
        onConfirm={handleRemove}
        onCancel={() => setConfirmRemove(false)}
      />
    </div>
  );
}
