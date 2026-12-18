/**
 * Renders a JSON-LD <script> for structured data. Server component — emits the
 * tag into the page HTML so crawlers read it without running JS. Use with the
 * builders in `@/lib/jsonld`. Multiple <JsonLd> per page are fine.
 */
import { jsonLdText } from "@/lib/jsonld";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Schema is built from our own constants, copy and data files (no user
      // input); `jsonLdText` still escapes `<` so no value can end the tag.
      dangerouslySetInnerHTML={{ __html: jsonLdText(data) }}
    />
  );
}
