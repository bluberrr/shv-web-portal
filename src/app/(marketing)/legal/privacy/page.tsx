// src/app/legal/privacy/page.tsx
import type { Metadata } from "next";
import { LegalDocument } from "../../../../components/legal/LegalDocument";
import { PRIVACY } from "../../../../content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy · SHV Groups",
  description: "What personal data SHV Groups collects, why, who it is shared with, how long it is kept, and your rights over it.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      doc={PRIVACY}
      related={[
        { label: "Terms of Use", href: "/legal/terms" },
        { label: "AI Safety Framework", href: "/legal/ai-safety-framework" },
      ]}
    />
  );
}