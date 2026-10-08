// src/app/legal/terms/page.tsx
import type { Metadata } from "next";
import { LegalDocument } from "../../../../components/legal/LegalDocument";
import { TERMS } from "../../../../content/legal/terms";

export const metadata: Metadata = {
  title: "Terms of Use · SHV Groups",
  description: "The terms that govern use of SHV Groups' websites, models, platforms and programmes.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      doc={TERMS}
      related={[
        { label: "Privacy Policy", href: "/legal/privacy" },
        { label: "AI Safety Framework", href: "/legal/ai-safety-framework" },
      ]}
    />
  );
}