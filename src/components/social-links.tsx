import Link from "next/link";
import { Github, Linkedin, Twitter, MessageCircle, Mail } from "lucide-react";

import { cn } from "@/lib/utils";
import { buildWhatsappLink } from "@/lib/whatsapp";

interface Socials {
  github?: string;
  linkedin?: string;
  twitter?: string;
  whatsapp?: string;
}

export function SocialLinks({
  socials,
  email,
  className,
}: {
  socials: Socials;
  email?: string;
  className?: string;
}) {
  const links = [
    socials.github && { href: socials.github, label: "GitHub", icon: Github },
    socials.linkedin && {
      href: socials.linkedin,
      label: "LinkedIn",
      icon: Linkedin,
    },
    socials.twitter && {
      href: socials.twitter,
      label: "Twitter / X",
      icon: Twitter,
    },
    socials.whatsapp && {
      href: buildWhatsappLink(socials.whatsapp),
      label: "WhatsApp",
      icon: MessageCircle,
    },
    email && { href: `mailto:${email}`, label: "Email", icon: Mail },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Github }[];

  if (links.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noreferrer"
          className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Icon className="h-4 w-4" />
        </Link>
      ))}
    </div>
  );
}
