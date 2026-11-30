// src/app/(marketing)/company/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle } from "../../../components/page/PageKit";
import { LinkRows } from "../../../components/company/CompanyKit";
import { JsonLd } from "../../../components/seo/JsonLd";
import { CX } from "../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../lib/seo";

export const metadata = pageMeta({
  title: "Company",
  description:
    "SHV Groups is a human-centric research lab working toward general intelligence. Who we are, where we are going, how we hold ourselves to account, and how to reach us.",
  path: "/company",
});

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" })} />
      <PageHero
        kicker="Company"
        title="The people and principles behind SHV."
        lede="A human-centric research lab working toward general intelligence that makes people more capable. Who we are, where we are going, and how we hold ourselves to account."
        actions={
          <>
            <Link href="/company/about" className={CX.pill}>
              About SHV
            </Link>
            <Link href="/company/contact" className={CX.pillGhost}>
              Contact
            </Link>
          </>
        }
      />
      <Band>
        <SectionTitle>About SHV.</SectionTitle>
        <LinkRows
          items={[
            { title: "About", note: "How SHV started, what we work on and how we work.", href: "/company/about" },
            { title: "Vision", note: "Where we are going, and what would change our mind.", href: "/company/vision" },
            { title: "Founder", note: "Shaurya Verma, and why he started SHV.", href: "/company/founder" },
          ]}
        />
      </Band>
      <Band tone="mist">
        <SectionTitle>Working with us.</SectionTitle>
        <LinkRows
          items={[
            { title: "AI safety framework", note: "The commitments every model we release is held to.", href: "/legal/ai-safety-framework" },
            { title: "Careers", note: "We are not hiring right now. How to stay in touch.", href: "/company/careers" },
            { title: "Contact", note: "Research, partnerships, press and safety concerns.", href: "/company/contact" },
            { title: "Support", note: "Help with accounts, Arena and developer access.", href: "/resources/support" },
          ]}
        />
      </Band>
    </>
  );
}
