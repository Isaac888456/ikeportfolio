import { buildMapsEmbedUrl } from "@/lib/whatsapp";

export function MapEmbed({ location }: { location: string }) {
  if (!location) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <iframe
        title={`Map showing ${location}`}
        src={buildMapsEmbedUrl(location)}
        className="h-64 w-full grayscale-[0.2]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
