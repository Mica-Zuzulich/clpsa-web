/**
 * Structured data is injected as a script tag rather than via `meta()` because
 * React Router's meta descriptors cannot express arbitrary script bodies.
 *
 * The payload is built by us from typed objects, never from user input, so
 * `dangerouslySetInnerHTML` here carries no injection surface. `<` is still
 * escaped so a stray value can never terminate the script element early.
 */
export function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
