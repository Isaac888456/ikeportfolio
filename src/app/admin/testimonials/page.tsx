import Link from "next/link";
import { Pencil } from "lucide-react";

import { getAllTestimonials } from "@/lib/data/testimonials";
import { deleteTestimonial } from "@/app/actions/testimonials";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Testimonials" };

export default async function AdminTestimonialsPage() {
  const testimonials = await getAllTestimonials();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Testimonials" actionHref="/admin/testimonials/new" actionLabel="New testimonial" />
      {testimonials.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">No testimonials yet.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {testimonials.map((t) => (
              <li key={t._id} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{t.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {[t.role, t.company].filter(Boolean).join(", ")}
                  </p>
                </div>
                <Badge variant={t.published ? "default" : "outline"}>
                  {t.published ? "Published" : "Hidden"}
                </Badge>
                <Button asChild variant="ghost" size="icon" aria-label="Edit">
                  <Link href={`/admin/testimonials/${t._id}/edit`}><Pencil /></Link>
                </Button>
                <DeleteButton action={deleteTestimonial.bind(null, t._id)} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
