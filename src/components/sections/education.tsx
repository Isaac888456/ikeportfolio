import { GraduationCap, Award, ExternalLink } from "lucide-react";

import { getEducation, getCertifications } from "@/lib/data/resume";
import { formatDateRange } from "@/lib/utils";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export async function Education() {
  const [education, certifications] = await Promise.all([
    getEducation(),
    getCertifications(),
  ]);

  if (education.length === 0 && certifications.length === 0) return null;

  return (
    <SectionShell id="education">
      <SectionHeading eyebrow="05 / Background" title="Education & credentials" />

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {education.length > 0 && (
          <Reveal>
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <ul className="space-y-4">
              {education.map((edu) => (
                <li
                  key={edu._id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </p>
                  <h3 className="mt-2 font-display font-semibold tracking-tight">
                    {edu.degree}
                    {edu.field ? `, ${edu.field}` : ""}
                  </h3>
                  <p className="text-sm text-primary">{edu.institution}</p>
                  {edu.description && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {edu.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {certifications.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
              <Award className="h-4 w-4" />
              Certifications
            </div>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li
                  key={cert._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div>
                    <h3 className="font-display font-semibold tracking-tight">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer} ·{" "}
                      {new Date(cert.issueDate).getFullYear()}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${cert.name} credential`}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </SectionShell>
  );
}
