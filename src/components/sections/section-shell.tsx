import { cn } from "@/lib/utils";

/** Consistent spacing + anchor wrapper for home-page sections. */
export function SectionShell({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 border-t border-border", className)}
    >
      <div className="container py-24">{children}</div>
    </section>
  );
}
