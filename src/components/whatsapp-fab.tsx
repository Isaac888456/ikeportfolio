import { getProfile } from "@/lib/data/profile";
import { WhatsAppButton } from "@/components/whatsapp-button";

/** Self-fetching WhatsApp FAB so pages keep their own caching behavior. */
export async function WhatsAppFab() {
  const profile = await getProfile();
  const number = profile?.socials?.whatsapp;
  if (!number) return null;

  return (
    <WhatsAppButton
      number={number}
      message={`Hi ${profile?.fullName ?? ""}, I saw your portfolio and…`}
    />
  );
}
