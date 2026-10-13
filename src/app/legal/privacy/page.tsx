// src/app/legal/privacy/page.tsx
import { LegalDocument } from "../../../components/legal/LegalDocument";
import { PRIVACY } from "../../../content/legal/privacy";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "What personal data SHV Groups collects, why, who it is shared with, how long it is kept, and your rights over it under Indian law.",
  path: "/legal/privacy",
  image: "privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Privacy Policy", path: "/legal/privacy" })} />
      <LegalDocument
        doc={PRIVACY}
        related={[
          { label: "Terms of Use", href: "/legal/terms" },
          { label: "AI Safety Framework", href: "/legal/ai-safety-framework" },
        ]}
      />
    </>
  );
}
