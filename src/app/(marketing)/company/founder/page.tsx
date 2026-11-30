// src/app/(marketing)/company/founder/page.tsx
import Link from "next/link";
import { PageHero, SpecStrip, Band, SectionTitle, Prose, Points } from "../../../../components/page/PageKit";
import { LinkRows } from "../../../../components/company/CompanyKit";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs, absolute } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "Shaurya Verma, Founder",
  description:
    "Shaurya Verma is the founder and research lead of SHV Groups. He leads the research behind Eunoia, SHV's programme toward general intelligence.",
  path: "/company/founder",
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shaurya Verma",
  jobTitle: "Founder and research lead",
  worksFor: { "@type": "Organization", name: "SHV Groups", url: absolute("/") },
  url: absolute("/company/founder"),
};

export default function FounderPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs({ name: "Company", path: "/company" }, { name: "Founder", path: "/company/founder" }), person]} />
      <PageHero
        kicker="Founder"
        title="Shaurya Verma"
        lede="Founder and research lead of SHV Groups. He leads the research behind Eunoia, our programme toward general intelligence, and wrote Apeiron's first paper."
        actions={
          <>
            <Link href="/resources/blog" className={CX.pill}>
              Read his writing
            </Link>
            <Link href="/company/contact?topic=press" className={CX.pillGhost}>
              Press and speaking
            </Link>
          </>
        }
      />
      <SpecStrip
        items={[
          { label: "Role", value: "Founder and research lead" },
          { label: "Founded", value: "SHV Groups, 2025" },
          { label: "Works on", value: "General intelligence" },
          { label: "Studies at", value: "IIT Madras" },
          { label: "Based in", value: "India" },
          { label: "Leads", value: "Eunoia, Apeiron" },
        ]}
      />

      <Band>
        <SectionTitle>Why he started SHV.</SectionTitle>
        <Prose>
          <p>
            "When I was fourteen I wanted a machine that could think alongside me. Not one that would think for me.
            One that would bring the calculation I could never do on my own, while I brought the judgement and the
            ideas it could never have.
          </p>
          <p>
            I spent the years after that reading, writing papers and building models toward that idea, and in the
            end the only way to keep doing it seriously was to start a company around it.
          </p>
          <p>
            Since then the field has turned more and more toward systems that replace people. I think that is the
            wrong goal, and an unnecessary one. SHV exists to build general intelligence that makes people more
            capable, and to do it safely, in public, and small enough that it can run where people actually are."
          </p>
        </Prose>
        <p className="mt-6 text-[14px] text-neutral-400">Shaurya Verma</p>
      </Band>

      <Band tone="mist">
        <SectionTitle>What he works on.</SectionTitle>
        <LinkRows
          items={[
            { title: "Eunoia", note: "The research programme toward general intelligence, including Omega, Zeta and Sigma.", href: "/eunoia", meta: "Research lead" },
            { title: "ECAD", note: "Evidence-Carrying Anomaly Discovery, Apeiron's first paper.", href: "/research/ecad", meta: "Author" },
            { title: "Project Tulips", note: "The AGI Safety and Alignment Committee SHV is convening.", href: "/tulips", meta: "Convenor" },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>How he works.</SectionTitle>
        <Points
          items={[
            "From first principles: what a system is for, then what would show it does not work.",
            "Tests are fixed before the results exist, and results that go against us are published.",
            "What is private stays private. What is claimed has to be checkable.",
          ]}
        />
      </Band>

      <Band tone="mist">
        <SectionTitle>Selected writing.</SectionTitle>
        <LinkRows
          items={[
            { title: "Designing Eunoia as a generational engine", note: "Models as lineages that keep learning, not frozen checkpoints.", href: "/resources/blog/designing-eunoia-from-theory-to-architecture", meta: "Essay" },
            { title: "The end of brute force", note: "Why the next gains in AI will not come from size.", href: "/resources/blog/the-end-of-brute-force-ai", meta: "Essay" },
            { title: "A kingdom of science", note: "Two million years to make a spark. Why we build.", href: "/resources/blog/a-kingdom-of-science", meta: "Essay" },
            { title: "Evidence-Carrying Anomaly Discovery", note: "The paper, open access.", href: "https://doi.org/10.5281/zenodo.23883469", meta: "Paper" },
          ]}
        />
      </Band>
    </>
  );
}
