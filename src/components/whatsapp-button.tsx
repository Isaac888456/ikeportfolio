import { MessageCircle } from "lucide-react";

import { buildWhatsappLink } from "@/lib/whatsapp";

export function WhatsAppButton({
  number,
  message,
}: {
  number?: string;
  message?: string;
}) {
  if (!number) return null;

  return (
    <a
      href={buildWhatsappLink(number, message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
