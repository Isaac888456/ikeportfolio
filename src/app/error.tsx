"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Replace with a real logger (Sentry, etc.) in production.
    console.error(error);
  }, [error]);

  return (
    <div className="container grid min-h-[70vh] place-items-center text-center">
      <div className="flex flex-col items-center gap-6">
        <p className="font-mono text-sm text-destructive">Error</p>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Something went wrong
        </h1>
        <p className="max-w-md text-muted-foreground">
          An unexpected error occurred. You can try again, and if it keeps
          happening, come back a little later.
        </p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
