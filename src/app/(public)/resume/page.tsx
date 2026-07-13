import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, Mail, ExternalLink } from "lucide-react";

import { getProfile } from "@/lib/data/profile";
import { isPdfResume, toDownloadUrl } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Resume",
  description: "View and download my CV.",
};

export default async function ResumePage() {
  const profile = await getProfile();
  const resumeUrl = profile?.resumeUrl;
  const fileName = profile?.resumeFileName ?? "";
  const isPdf = resumeUrl ? isPdfResume(resumeUrl, fileName) : false;

  return (
    <div className="container max-w-5xl py-16 md:py-20">
      <WhatsAppFab />

      <div className="flex flex-col items-center text-center">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
          <FileText className="h-8 w-8" />
        </div>

        <div className="mt-6">
          <SectionHeading
            align="center"
            title="Resume / CV"
            description={
              profile
                ? `${profile.fullName} — ${profile.role}`
                : "View and download my curriculum vitae."
            }
          />
        </div>

        {profile?.resumeUpdatedAt && resumeUrl && (
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Updated{" "}
            {new Date(profile.resumeUpdatedAt).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {resumeUrl ? (
            <>
              <Button asChild size="lg">
                <a href={toDownloadUrl(resumeUrl)} download={fileName || true} rel="noreferrer">
                  <Download />
                  Download CV
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={resumeUrl} target="_blank" rel="noreferrer">
                  <ExternalLink />
                  Open in new tab
                </a>
              </Button>
            </>
          ) : null}
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              <Mail />
              Contact me
            </Link>
          </Button>
        </div>
      </div>

      {/* Inline viewer */}
      <div className="mt-12">
        {!resumeUrl ? (
          <p className="mx-auto max-w-md rounded-xl border border-border bg-card px-6 py-8 text-center text-sm text-muted-foreground">
            The CV isn&apos;t available for download yet. Please check back
            soon or get in touch.
          </p>
        ) : isPdf ? (
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <iframe
              src={`${resumeUrl}#toolbar=0&navpanes=0`}
              title={`${profile?.fullName ?? "My"} CV`}
              className="h-[75vh] min-h-[520px] w-full"
            />
            <p className="border-t border-border px-4 py-3 text-center text-xs text-muted-foreground">
              Having trouble viewing it here?{" "}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                Open the PDF in a new tab
              </a>{" "}
              or use the download button above.
            </p>
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-border bg-card px-6 py-8 text-center">
            <FileText className="h-8 w-8 text-primary" />
            <p className="text-sm font-medium">{fileName || "Resume document"}</p>
            <p className="text-sm text-muted-foreground">
              This CV is a Word document, so it can&apos;t be previewed in the
              browser — use the download button above to read it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
