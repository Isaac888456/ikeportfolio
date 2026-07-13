import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Hide the wordmark and show only the monogram mark. */
  markOnly?: boolean;
}

/** INKG brand mark: an "ING" monogram in a rounded badge + wordmark. */
export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="INKG Portfolio home"
      className={cn(
        "group inline-flex items-center gap-2.5 font-display font-bold tracking-tight",
        className
      )}
    >
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-translate-y-0.5"
      >
        <span className="font-display text-[13px] font-bold leading-none">
          INKG
        </span>
      </span>
      {!markOnly && (
        <span className="text-lg">
          INKG<span className="text-primary">.</span>
        </span>
      )}
    </Link>
  );
}
