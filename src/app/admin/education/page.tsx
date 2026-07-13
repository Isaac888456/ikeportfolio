import Link from "next/link";
import { Pencil, Plus, GraduationCap, Award, ExternalLink } from "lucide-react";

import { getEducation, getCertifications } from "@/lib/data/resume";
import { deleteEducation, deleteCertification } from "@/app/actions/education";
import { formatDateRange } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Education & Credentials" };

export default async function AdminEducationPage() {
  const [education, certifications] = await Promise.all([
    getEducation(),
    getCertifications(),
  ]);

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Education & Credentials"
        description="Degrees and certifications shown in the “Education & credentials” section."
      />

      {/* Education */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <GraduationCap className="h-4 w-4 text-primary" />
            Education
          </h2>
          <Button asChild size="sm">
            <Link href="/admin/education/new">
              <Plus />
              New education
            </Link>
          </Button>
        </div>

        {education.length === 0 ? (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No education entries yet.
          </p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <ul className="divide-y divide-border">
              {education.map((edu) => (
                <li key={edu._id} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {edu.degree}
                      {edu.field ? `, ${edu.field}` : ""}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution} ·{" "}
                      {formatDateRange(edu.startDate, edu.endDate)}
                    </p>
                  </div>
                  <Button asChild variant="ghost" size="icon" aria-label="Edit">
                    <Link href={`/admin/education/${edu._id}/edit`}><Pencil /></Link>
                  </Button>
                  <DeleteButton
                    action={deleteEducation.bind(null, edu._id)}
                    title="Delete this education entry?"
                    confirmText={`“${edu.degree} — ${edu.institution}” will be removed from your portfolio. This action can't be undone.`}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Certifications */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Award className="h-4 w-4 text-primary" />
            Certifications
          </h2>
          <Button asChild size="sm" variant="outline">
            <Link href="/admin/education/certifications/new">
              <Plus />
              New certification
            </Link>
          </Button>
        </div>

        {certifications.length === 0 ? (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No certifications yet.
          </p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <ul className="divide-y divide-border">
              {certifications.map((cert) => (
                <li key={cert._id} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-medium">
                      {cert.name}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${cert.name} credential`}
                          className="text-muted-foreground transition-colors hover:text-primary"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer} · {new Date(cert.issueDate).getFullYear()}
                    </p>
                  </div>
                  <Button asChild variant="ghost" size="icon" aria-label="Edit">
                    <Link href={`/admin/education/certifications/${cert._id}/edit`}>
                      <Pencil />
                    </Link>
                  </Button>
                  <DeleteButton
                    action={deleteCertification.bind(null, cert._id)}
                    title="Delete this certification?"
                    confirmText={`“${cert.name}” from ${cert.issuer} will be removed from your portfolio. This action can't be undone.`}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
