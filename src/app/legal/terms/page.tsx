// src/app/legal/terms/page.tsx
import { LegalDocument } from "../../../components/legal/LegalDocument";
import { TERMS } from "../../../content/legal/terms";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Terms of Use",
  description:
    "The terms that govern use of SHV Groups' websites, models, platforms and programmes.",
  path: "/legal/terms",
  image: "terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Terms of Use", path: "/legal/terms" })} />
      <LegalDocument
        doc={TERMS}
        related={[
          { label: "Privacy Policy", href: "/legal/privacy" },
          { label: "AI Safety Framework", href: "/legal/ai-safety-framework" },
        ]}
      />
    </>
  );
}
