import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names while resolving conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Convert Mongoose lean() results into plain, JSON-serializable objects that
 * are safe to pass from Server Components to Client Components (ObjectId ->
 * string, Date -> ISO string).
 */
export function serialize(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value));
}

/** Format a date range like "Jan 2022 — Present". */
export function formatDateRange(
  start: string | Date,
  end?: string | Date | null
): string {
  const fmt = (d: string | Date) =>
    new Date(d).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  return `${fmt(start)} — ${end ? fmt(end) : "Present"}`;
}

/** True when a CV url/filename points at a PDF (embeddable in an iframe). */
export function isPdfResume(url: string, fileName?: string): boolean {
  const path = url.split(/[?#]/)[0].toLowerCase();
  return path.endsWith(".pdf") || Boolean(fileName?.toLowerCase().endsWith(".pdf"));
}

/**
 * Build a forced-download URL. The app-served CV takes a `?download=1` flag;
 * Cloudinary-delivered files get the `fl_attachment` flag injected; other
 * hosts pass through unchanged (the anchor's `download` attr still helps for
 * same-origin files).
 */
export function toDownloadUrl(url: string): string {
  if (url.startsWith("/api/resume")) {
    return "/api/resume?download=1";
  }
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/fl_attachment/");
  }
  return url;
}

/** Turn a title into a URL-safe slug. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
