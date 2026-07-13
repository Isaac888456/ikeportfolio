import Image from "next/image";
import { MapPin, Briefcase, CircleDot } from "lucide-react";

import { getProfile } from "@/lib/data/profile";
import { SectionShell } from "@/components/sections/section-shell";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export async function About() {
  const profile = await getProfile();
  if (!profile) return null;

  const facts = [
    { icon: MapPin, label: profile.location || "Remote" },
    {
      icon: Briefcase,
      label: profile.yearsExperience
        ? `${profile.yearsExperience}+ years experience`
        : "Open to work",
    },
    {
      icon: CircleDot,
      label: profile.availableForWork ? "Available for work" : "Currently engaged",
    },
  ];

  return (
    <SectionShell id="about">
      <SectionHeading
        eyebrow="01 / About"
        title="From Vision to Reality."
        description={profile.tagline}
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-4 text-muted-foreground">
          {profile.bio.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          {profile.avatarUrl && (
            <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-secondary lg:mx-0">
              <Image
                src={profile.avatarUrl}
                alt={`Portrait of ${profile.fullName}`}
                fill
                sizes="(max-width: 1024px) 320px, 380px"
                className="object-cover"
              />
            </div>
          )}
          <ul className="space-y-3">
            {facts.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </SectionShell>
  );
}
