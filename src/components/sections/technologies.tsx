import { getTechnologies } from "@/lib/data/resume";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

export async function Technologies() {
  const technologies = await getTechnologies();
  if (technologies.length === 0) return null;

  // Group by category, preserving insertion order.
  const groups = new Map<string, string[]>();
  for (const tech of technologies) {
    const list = groups.get(tech.category) ?? [];
    list.push(tech.name);
    groups.set(tech.category, list);
  }

  return (
    <SectionShell id="technologies">
      <SectionHeading
        eyebrow="06 / Stack"
        title="Technologies"
        description="The toolbelt I reach for, grouped by where it lives in the stack."
      />

      <Reveal className="mt-10 space-y-8">
        {Array.from(groups, ([category, names]) => (
          <div key={category}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {names.map((name) => (
                <Badge key={name} variant="secondary" className="px-3 py-1">
                  {name}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </SectionShell>
  );
}
