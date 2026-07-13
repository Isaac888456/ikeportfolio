"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Image carousel for a project's gallery: one large slide with previous/next
 * arrow buttons, a counter, and clickable dots. Wraps around at the ends.
 */
export function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = React.useState(0);
  const count = images.length;

  const prev = React.useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count]
  );
  const next = React.useCallback(
    () => setIndex((i) => (i + 1) % count),
    [count]
  );

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  }

  if (count === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} gallery`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
    >
      <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
        <div className="relative aspect-video">
          {images.map((src, i) => (
            <Image
              key={`${src}-${i}`}
              src={src}
              alt={`${title} screenshot ${i + 1} of ${count}`}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className={cn(
                "object-cover transition-opacity duration-300",
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              )}
              priority={i === 0}
            />
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="absolute bottom-3 right-3 rounded-full bg-background/80 px-2.5 py-1 font-mono text-xs text-foreground backdrop-blur">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index
                  ? "w-6 bg-primary"
                  : "w-2 bg-border hover:bg-muted-foreground"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
