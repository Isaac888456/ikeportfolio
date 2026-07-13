import { cn } from "@/lib/utils";

/** Card wrapper for admin forms. */
export function FormShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl rounded-xl border border-border bg-card p-6", className)}>
      {children}
    </div>
  );
}
