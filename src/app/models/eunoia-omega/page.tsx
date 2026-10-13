// src/app/models/eunoia-omega/page.tsx
//
// Omega has its own page, separate from the shared model template. A static
// folder beats the [slug] route, so this is what /models/eunoia-omega shows.
import { OmegaPage } from "../../../components/omega/OmegaPage";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Eunoia Omega",
  description:
    "Eunoia Omega is a compact reasoning model from Eunoia Labs for problems it has never seen before. Fewer than 500 million parameters, evaluated on ARC-AGI.",
  path: "/models/eunoia-omega",
  // the share card draws Omega's ASCII mark (media.ts: kind "live")
  image: "eunoia-omega",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbs({ name: "Models", path: "/models" }, { name: "Eunoia Omega", path: "/models/eunoia-omega" })}
      />
      <OmegaPage />
    </>
  );
}
