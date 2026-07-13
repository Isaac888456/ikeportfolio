import { getServices } from "@/lib/data/resume";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Stagger } from "@/components/reveal";
import { DynamicIcon } from "@/components/dynamic-icon";

export async function Services() {
  const services = await getServices();
  if (services.length === 0) return null;

  return (
    <SectionShell id="services">
      <SectionHeading
        eyebrow="03 / Services"
        title="How I can help"
        description="End-to-end delivery, or focused help on the part of the stack you need most."
      />

      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service._id}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <DynamicIcon name={service.icon} className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {service.description}
            </p>
          </div>
        ))}
      </Stagger>
    </SectionShell>
  );
}
