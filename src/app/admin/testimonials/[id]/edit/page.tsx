import { notFound } from "next/navigation";
import { getTestimonialById } from "@/lib/data/testimonials";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { TestimonialForm } from "@/components/admin/testimonial-form";

export const metadata = { title: "Edit testimonial" };

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const testimonial = await getTestimonialById(id);
  if (!testimonial) notFound();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Edit testimonial" description={testimonial.name} />
      <FormShell><TestimonialForm testimonial={testimonial} /></FormShell>
    </div>
  );
}
