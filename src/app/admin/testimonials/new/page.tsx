import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormShell } from "@/components/admin/form-shell";
import { TestimonialForm } from "@/components/admin/testimonial-form";

export const metadata = { title: "New testimonial" };

export default function NewTestimonialPage() {
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="New testimonial" />
      <FormShell><TestimonialForm /></FormShell>
    </div>
  );
}
