/**
 * Renders a JSON-LD <script> for structured data (SEO).
 * Data is server-rendered and safe (no user-controlled executable content).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
