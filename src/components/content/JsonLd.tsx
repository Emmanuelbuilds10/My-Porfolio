/**
 * Renders structured data as a native script tag, as the Next.js docs
 * recommend. `<` is escaped so a title or excerpt can never close the tag.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
