import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Services } from "@/components/sections/services";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Technologies } from "@/components/sections/technologies";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Testimonials } from "@/components/sections/testimonials";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { PersonJsonLd } from "@/components/person-json-ld";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

// Re-fetch content from MongoDB at most once per minute (ISR).
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Education />
      <Technologies />
      <FeaturedProjects />
      <Testimonials />

      <SectionShell id="contact">
        <Reveal className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-card p-8 sm:p-12">
          <SectionHeading
            eyebrow="08 / Contact"
            title="Have a project in mind?"
            description="I'm open to freelance work and collaborations. Let's talk about what you're building."
          />
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Start a conversation
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/resume">
                <FileText />
                View resume
              </Link>
            </Button>
          </div>
        </Reveal>
      </SectionShell>

      <WhatsAppFab />
    </>
  );
}
