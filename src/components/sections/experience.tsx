import { getExperiences } from "@/lib/data/resume";
import { formatDateRange } from "@/lib/utils";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Stagger } from "@/components/reveal";

export async function Experience() {
  const experiences = await getExperiences();
  if (experiences.length === 0) return null;

  return (
    <SectionShell id="experience">
      <SectionHeading
        eyebrow="04 / Experience"
        title="Where I've worked"
      />

      <Stagger className="mt-10 space-y-0">
        {experiences.map((exp) => (
          <div
            key={exp._id}
            className="relative border-l border-border pb-10 pl-8 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" />
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {formatDateRange(exp.startDate, exp.endDate)}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">
              {exp.role}
            </h3>
            <p className="text-sm text-primary">
              {exp.company}
              {exp.location ? ` · ${exp.location}` : ""}
            </p>
            {exp.description && (
              <p className="mt-3 text-sm text-muted-foreground">
                {exp.description}
              </p>
            )}
            {exp.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {exp.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </Stagger>
    </SectionShell>
  );
}
