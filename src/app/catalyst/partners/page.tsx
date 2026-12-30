// src/app/catalyst/partners/page.tsx
import { PartnersPage } from "../../../components/catalyst/PartnersPage";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Partner with Catalyst 2027",
  description:
    "Support SHV Catalyst 2027, a two-week online research hackathon on what people and AI can do together. Provide compute, model access, mentors, awards, datasets or reach for the first edition.",
  path: "/catalyst/partners",
  image: "catalyst",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Catalyst 2027", path: "/catalyst" }, { name: "Partners", path: "/catalyst/partners" })} />
      <PartnersPage />
    </>
  );
}
