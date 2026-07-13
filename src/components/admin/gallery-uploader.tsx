"use client";

import * as React from "react";
import { UploadCloud, Loader2, X, Plus } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface GalleryUploaderProps {
  label?: string;
  value: string[];
  onChange: (urls: string[]) => void;
  folder?: string;
}

/**
 * Multi-image uploader for project galleries: pick several files at once,
 * each uploads to Cloudinary; thumbnails can be removed individually.
 */
export function GalleryUploader({
  label = "Gallery images",
  value,
  onChange,
  folder = "inkg-portfolio/projects",
}: GalleryUploaderProps) {
  const [uploading, setUploading] = React.useState(0); // files in flight
  const [error, setError] = React.useState<string | null>(null);
  const [urlDraft, setUrlDraft] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function uploadOne(file: File): Promise<string | null> {
    const signRes = await fetch("/api/upload/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder }),
    });
    const sign = await signRes.json();
    if (!sign.configured) {
      throw new Error("Cloudinary isn't configured — paste image URLs instead.");
    }

    const form = new FormData();
    form.append("file", file);
    form.append("api_key", sign.apiKey);
    form.append("timestamp", String(sign.timestamp));
    form.append("signature", sign.signature);
    form.append("folder", sign.folder);

    const uploadRes = await fetch(
      `https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`,
      { method: "POST", body: form }
    );
    const uploaded = await uploadRes.json();
    if (!uploaded.secure_url) {
      throw new Error(uploaded.error?.message ?? "Upload failed.");
    }
    return uploaded.secure_url as string;
  }

  async function handleFiles(files: FileList) {
    setError(null);
    setUploading(files.length);
    const added: string[] = [];
    try {
      for (const file of Array.from(files)) {
        const url = await uploadOne(file);
        if (url) added.push(url);
        setUploading((n) => Math.max(0, n - 1));
      }
      if (added.length) onChange([...value, ...added]);
    } catch (e) {
      if (added.length) onChange([...value, ...added]);
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(0);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function addUrl() {
    const url = urlDraft.trim();
    if (!url) return;
    onChange([...value, url]);
    setUrlDraft("");
  }

  function removeAt(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {value.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative overflow-hidden rounded-lg border border-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                className="h-24 w-36 object-cover"
              />
              <span className="absolute bottom-1 left-1 rounded bg-background/80 px-1.5 font-mono text-[10px] text-foreground">
                {i + 1}
              </span>
              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label={`Remove image ${i + 1}`}
                className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-background/80 text-foreground hover:bg-background"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading > 0}
          className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:opacity-50"
        >
          {uploading > 0 ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="h-4 w-4" />
          )}
          {uploading > 0
            ? `Uploading… (${uploading} left)`
            : "Upload images"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
          }}
        />
      </div>

      <div className="flex gap-2">
        <Input
          type="url"
          placeholder="…or paste an image URL"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addUrl();
            }
          }}
        />
        <Button
          type="button"
          variant="outline"
          onClick={addUrl}
          disabled={!urlDraft.trim()}
        >
          <Plus />
          Add
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        You can select several images at once. Visitors browse them with
        next/previous arrows on the project page.
      </p>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
