"use client";

import * as React from "react";
import { UploadCloud, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MediaUploaderProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  resourceType?: "image" | "video";
  folder?: string;
}

export function MediaUploader({
  label = "Media",
  value,
  onChange,
  resourceType = "image",
  folder = "inkg-portfolio",
}: MediaUploaderProps) {
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setError(null);
    setUploading(true);
    try {
      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });
      const sign = await signRes.json();

      if (!sign.configured) {
        setError(
          "Cloudinary isn't configured yet — paste a URL below instead."
        );
        return;
      }

      const form = new FormData();
      form.append("file", file);
      form.append("api_key", sign.apiKey);
      form.append("timestamp", String(sign.timestamp));
      form.append("signature", sign.signature);
      form.append("folder", sign.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sign.cloudName}/${resourceType}/upload`,
        { method: "POST", body: form }
      );
      const uploaded = await uploadRes.json();

      if (uploaded.secure_url) {
        onChange(uploaded.secure_url as string);
      } else {
        setError(uploaded.error?.message ?? "Upload failed.");
      }
    } catch {
      setError("Upload failed. You can paste a URL below instead.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {value && (
        <div className="relative w-fit overflow-hidden rounded-lg border border-border">
          {resourceType === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="h-32 w-auto object-cover" />
          ) : (
            <video src={value} className="h-32 w-auto" controls />
          )}
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Remove media"
            className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-background/80 text-foreground hover:bg-background"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className={cn(
            "inline-flex items-center gap-2 rounded-md border border-dashed border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:opacity-50"
          )}
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="h-4 w-4" />
          )}
          {uploading ? "Uploading…" : `Upload ${resourceType}`}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={resourceType === "image" ? "image/*" : "video/*"}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>

      <Input
        type="url"
        placeholder="…or paste a media URL"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
