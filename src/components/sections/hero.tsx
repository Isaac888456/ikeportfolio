import { getProfile } from "@/lib/data/profile";
import { slugify } from "@/lib/utils";
import { HeroContent } from "@/components/sections/hero-content";

export async function Hero() {
  const profile = await getProfile();
  const handle = slugify(profile?.fullName ?? "Isaac Gyasi");

  return (
    <HeroContent
      handle={`~/${handle}`}
      badge={
        profile?.heroBadge ||
        (profile?.availableForWork ? "available for work" : "portfolio")
      }
      headline={profile?.heroHeadline || "I build reliable web systems,"}
      highlight={profile?.heroHighlight || "from database to interface."}
      subheading={
        profile?.heroSubheading ||
        profile?.tagline ||
        "Full-stack engineer specializing in Next.js, TypeScript, and MongoDB. I design, ship, and maintain production applications end to end."
      }
    />
  );
}
