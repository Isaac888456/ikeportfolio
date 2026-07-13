import { getProfile } from "@/lib/data/profile";
import { JsonLd } from "@/components/json-ld";

function baseUrl(): string {
  return (process.env.AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

/** Emits Person structured data for the home page (self-fetching). */
export async function PersonJsonLd() {
  const profile = await getProfile();
  if (!profile) return null;

  const sameAs = [
    profile.socials?.github,
    profile.socials?.linkedin,
    profile.socials?.twitter,
  ].filter(Boolean);

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.fullName,
        jobTitle: profile.role,
        description: profile.tagline || undefined,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        url: baseUrl(),
        image: profile.avatarUrl || undefined,
        address: profile.location
          ? { "@type": "PostalAddress", addressLocality: profile.location }
          : undefined,
        sameAs: sameAs.length ? sameAs : undefined,
      }}
    />
  );
}
