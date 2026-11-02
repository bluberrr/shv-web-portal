// src/app/research/ecad/page.tsx
//
// Release page for Evidence-Carrying Anomaly Discovery (Apeiron, DoCA).
// Layout: components/research/EcadPage.tsx. Content: content/ecad.ts.
import { EcadPage } from "../../../components/research/EcadPage";
import { JsonLd } from "../../../components/seo/JsonLd";
import { article, breadcrumbs, pageMeta } from "../../../lib/seo";
import { ECAD } from "../../../content/ecad";

const description =
  "A method for deciding when an unusual object in a telescope survey counts as a discovery: a stated error rate, replication across independent exposures, an evidence trail, a simulation study and a pre-registered protocol.";

export const metadata = pageMeta({
  title: "Evidence-Carrying Anomaly Discovery",
  description,
  path: "/research/ecad",
  image: "research-ecad",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs({ name: "Research", path: "/research" }, { name: "ECAD", path: "/research/ecad" }),
          {
            ...article({
              title: ECAD.title,
              description,
              path: "/research/ecad",
              image: "research-ecad",
              datePublished: ECAD.published,
              author: "Shaurya Verma",
              section: "Research",
            }),
            "@type": "ScholarlyArticle",
            identifier: { "@type": "PropertyValue", propertyID: "DOI", value: ECAD.doi },
            sameAs: `https://doi.org/${ECAD.doi}`,
            license: "https://creativecommons.org/licenses/by/4.0/",
          },
        ]}
      />
      <EcadPage />
    </>
  );
}
