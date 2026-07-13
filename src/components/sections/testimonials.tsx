import { Quote } from "lucide-react";
import Image from "next/image";

import { getPublishedTestimonials } from "@/lib/data/testimonials";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Stagger } from "@/components/reveal";

export async function Testimonials() {
  const testimonials = await getPublishedTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <SectionShell id="testimonials">
      <SectionHeading
        eyebrow="07 / Testimonials"
        title="What people say"
        description="Feedback from people I've built with and for."
      />

      <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t._id}
            className="flex flex-col rounded-xl border border-border bg-card p-6"
          >
            <Quote className="h-6 w-6 text-primary/40" />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              {t.avatarUrl ? (
                <Image
                  src={t.avatarUrl}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-mono text-sm font-semibold text-primary">
                  {t.name.charAt(0)}
                </span>
              )}
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                {(t.role || t.company) && (
                  <p className="text-xs text-muted-foreground">
                    {[t.role, t.company].filter(Boolean).join(", ")}
                  </p>
                )}
              </div>
            </figcaption>
          </figure>
        ))}
      </Stagger>
    </SectionShell>
  );
}
