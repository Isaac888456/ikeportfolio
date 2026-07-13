import { getSkillsGrouped } from "@/lib/data/resume";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger } from "@/components/reveal";

export async function Skills() {
  const groups = await getSkillsGrouped();
  if (groups.length === 0) return null;

  return (
    <SectionShell id="skills">
      <SectionHeading
        eyebrow="02 / Skills"
        title="What I work with"
        description="A snapshot of the tools and disciplines I use to take products from idea to production."
      />

      <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              {group.category}
            </h3>
            <ul className="mt-5 space-y-4">
              {group.skills.map((skill) => (
                <li key={skill._id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Stagger>
    </SectionShell>
  );
}
