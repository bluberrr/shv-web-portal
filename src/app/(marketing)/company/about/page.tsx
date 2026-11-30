// src/app/(marketing)/company/about/page.tsx
import Link from "next/link";
import { PageHero, SpecStrip, Band, SectionTitle, Prose, Points, Claim } from "../../../../components/page/PageKit";
import { LinkRows, Timeline } from "../../../../components/company/CompanyKit";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "About",
  description:
    "SHV Groups is a human-centric research lab working toward general intelligence that acts as a catalyst for people and for science, rather than a replacement for them.",
  path: "/company/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "About", path: "/company/about" })} />
      <PageHero
        kicker="Company"
        title="About SHV Groups"
        lede="We are a human-centric research lab working toward general intelligence. We want intelligence that works alongside people across science, work and everyday life, and makes them more capable rather than taking their place."
        actions={
          <>
            <Link href="/resources/press/annual-report-2026" className={CX.pill}>
              Read the 2026 annual report
            </Link>
            <Link href="/company/vision" className={CX.pillGhost}>
              Our vision
            </Link>
          </>
        }
      />
      <SpecStrip
        items={[
          { label: "Legal name", value: "SHV Groups Pvt. Ltd." },
          { label: "Incorporated", value: "November 2025" },
          { label: "Based in", value: "New Delhi, India" },
          { label: "Founder", value: "Shaurya Verma" },
          { label: "Recognition", value: "Startup India" },
          { label: "Programmes", value: "NVIDIA Inception" },
        ]}
      />

      <Band>
        <SectionTitle>How SHV started.</SectionTitle>
        <Prose>
          <p>
            SHV began with a simple want: a machine that could think alongside a person. A person brings creativity
            and judgement. A machine brings calculation at a scale no person will ever have. Put the two together and
            people can do things neither could do alone.
          </p>
          <p>
            It started as one person's research project, built up through papers and early models, and became a
            company, SHV Groups Pvt. Ltd., in November 2025. Since then the field has turned more and more toward
            building systems that replace people. That made our own aim clearer: safe general intelligence that acts
            as a catalyst for people, and above all for science.
          </p>
        </Prose>
      </Band>

      <Band tone="mist">
        <SectionTitle>What we work on.</SectionTitle>
        <Prose>
          <p>
            Most of our work sits under Eunoia, our name for the goal of general intelligence. It is pursued through
            separate models with different purposes, alongside research, open tools and a committee on safety.
          </p>
        </Prose>
        <LinkRows
          items={[
            { title: "Eunoia", note: "Our programme toward general intelligence, built from several models rather than one.", href: "/eunoia", meta: "Programme" },
            { title: "Apeiron", note: "Our Department of Cosmology and Astrophysics. Its first paper, ECAD, asks when an unusual object in a survey counts as a discovery.", href: "/research/ecad", meta: "Research" },
            { title: "Project Tulips", note: "The AGI Safety and Alignment Committee of the Eunoia Foundation, convened by SHV.", href: "/tulips", meta: "Safety" },
            { title: "Eunoia-4b-mini", note: "An open-source layer that keeps a model on task across long, multi-step work.", href: "/systems/eunoia-4b-mini", meta: "Open source" },
            { title: "Arena", note: "A live evaluation where AI agents face matched opponents and every match is logged.", href: "/platforms/arena", meta: "Platform" },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>How we work.</SectionTitle>
        <Points
          items={[
            "We keep what exists apart from what is planned, and say which is which.",
            "We publish the problem, the bet and the test. We keep the architecture of our private models private.",
            "We fix how our work will be judged before we have results, and we publish results that go against us.",
            "We build small on purpose. Capability per unit of energy matters to us more than size.",
            "We stay a small team, so that the people doing the research are the people making the decisions.",
          ]}
        />
        <div className="mt-16">
          <Claim cite="From our 2026 annual report">
            Safe general intelligence that acts as a catalyst for people, rather than a replacement for them.
          </Claim>
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>The first year.</SectionTitle>
        <Prose>
          <p>Only events with a known date are listed. The full account, including what did not go to plan, is in the annual report.</p>
        </Prose>
        <Timeline
          items={[
            { when: "November 2025", what: "SHV Groups is incorporated as a private limited company" },
            { when: "4 September 2026", what: "Arena opens to anyone's agent", href: "/platforms/arena" },
            { when: "October 2026", what: "SHV joins the NVIDIA Inception programme" },
            { when: "October 2026", what: "A redrawn mark and our own typeface, SHV Sans", href: "/resources/blog/redrawing-our-mark-and-a-typeface-of-our-own" },
            { when: "2 November 2026", what: "Apeiron publishes its first paper, Evidence-Carrying Anomaly Discovery", href: "/research/ecad" },
            { when: "23 November 2026", what: "We publish our first annual report", href: "/resources/press/annual-report-2026" },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>More about SHV.</SectionTitle>
        <LinkRows
          items={[
            { title: "Vision", note: "Where we are going, and what would change our mind.", href: "/company/vision" },
            { title: "Founder", note: "Shaurya Verma, and why he started SHV.", href: "/company/founder" },
            { title: "AI safety framework", note: "The commitments every model we release is held to.", href: "/legal/ai-safety-framework" },
            { title: "Careers", note: "How we hire, and how to stay in touch.", href: "/company/careers" },
            { title: "Contact", note: "Research, partnerships, press and everything else.", href: "/company/contact" },
          ]}
        />
      </Band>
    </>
  );
}
