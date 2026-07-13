import Link from "next/link";
import { MapPin, Mail } from "lucide-react";

import { getProfile } from "@/lib/data/profile";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";

const QUICK_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export async function Footer() {
  const profile = await getProfile();
  const year = new Date().getFullYear();
  const name = profile?.fullName ?? "Isaac Gyasi";

  return (
    <footer className="border-t border-border">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            {profile?.tagline ?? "Full-stack engineering, built to ship."}
          </p>
          {profile && (
            <SocialLinks socials={profile.socials} email={profile.email} />
          )}
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {profile?.email && (
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </li>
            )}
            {profile?.location && (
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container flex h-14 items-center justify-center text-xs text-muted-foreground">
          &copy; {year} {name}.
        </div>
      </div>
    </footer>
  );
}
