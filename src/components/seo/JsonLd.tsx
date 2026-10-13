// src/components/seo/JsonLd.tsx
//
// Structured data for search engines, rendered in the server HTML so it is
// there on the first crawl (a client-side <Script> is not). Pass one object
// or several.
export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          // "<" is escaped so text inside the data can never close the tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
