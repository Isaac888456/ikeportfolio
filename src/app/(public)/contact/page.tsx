import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

import { getProfile } from "@/lib/data/profile";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { ContactForm } from "@/components/contact/contact-form";
import { MapEmbed } from "@/components/contact/map-embed";
import { Button } from "@/components/ui/button";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — send a message or connect on social media.",
};

export default async function ContactPage() {
  const profile = await getProfile();

  const details = [
    profile?.email && {
      icon: Mail,
      label: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile?.phone && {
      icon: Phone,
      label: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    },
    profile?.location && { icon: MapPin, label: profile.location },
  ].filter(Boolean) as {
    icon: typeof Mail;
    label: string;
    href?: string;
  }[];

  return (
    <div className="container py-20">
      <WhatsAppFab />
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something"
        description="Have a project in mind or just want to say hello? Send a message and I'll reply as soon as I can."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-8">
          <ul className="space-y-3">
            {details.map(({ icon: Icon, label, href }) => {
              const content = (
                <span className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{label}</span>
                </span>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className="block">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>

          {profile?.socials?.whatsapp && (
            <Button asChild variant="outline" size="lg">
              <a
                href={buildWhatsappLink(
                  profile.socials.whatsapp,
                  "Hi Isaac, I saw your portfolio and…"
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
          )}

          {profile && (
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Elsewhere
              </p>
              <SocialLinks
                socials={profile.socials}
                email={profile.email}
              />
            </div>
          )}

          {profile?.location && <MapEmbed location={profile.location} />}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
