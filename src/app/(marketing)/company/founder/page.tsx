// src/app/(marketing)/company/founder/page.tsx
import Link from "next/link";
import { SpecStrip, Band, SectionTitle, Prose, Points } from "../../../../components/page/PageKit";
import { LinkRows } from "../../../../components/company/CompanyKit";
import { FounderPortrait } from "../../../../components/company/FounderPortrait";
import { JsonLd } from "../../../../components/seo/JsonLd";
import StructuredData from "../../../../components/seo/StructuredData";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "Shaurya Verma, Founder",
  description:
    "Shaurya Verma is the founder and research lead of SHV Groups. He leads the research behind Eunoia, SHV's programme toward general intelligence.",
  path: "/company/founder",
});

export default function FounderPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "Founder", path: "/company/founder" })} />
      <StructuredData />
      <header className="pb-[clamp(56px,7vw,96px)] pt-[clamp(120px,14vw,200px)]">
        <div className="mx-auto grid w-full max-w-[1320px] items-end gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:gap-20 lg:px-[72px]">
          <div>
            <div className="mb-7 text-[14px] text-neutral-500">Founder</div>
            <h1 className="max-w-[18ch] text-[clamp(40px,6vw,84px)] font-medium leading-[1.02] tracking-[-0.042em]">Shaurya Verma</h1>
            <p className="mt-7 max-w-[62ch] text-[clamp(17px,1.6vw,22px)] leading-[1.5] text-neutral-600">
              Founder and research lead of SHV Groups. He leads the research behind Eunoia, our programme toward general intelligence, and
              wrote Apeiron&rsquo;s first paper.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/resources/blog" className={CX.pill}>
                Read his writing
              </Link>
              <Link href="/company/contact?topic=press" className={CX.pillGhost}>
                Press and speaking
              </Link>
            </div>
          </div>
          <FounderPortrait className="max-w-[340px] lg:max-w-none" />
        </div>
      </header>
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
