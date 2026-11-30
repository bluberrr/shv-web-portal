// src/app/(marketing)/legal/ai-safety-framework/page.tsx
import Link from "next/link";
import { PageHero, SpecStrip, Band, SectionTitle, Prose, Steps, Points } from "../../../../components/page/PageKit";
import { LinkRows, Pair, Timeline } from "../../../../components/company/CompanyKit";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "AI safety framework",
  description:
    "The commitments every SHV Groups model is held to: what we release and to whom, how people stay in control, how we test, and how decisions are made today.",
  path: "/legal/ai-safety-framework",
});

export default function AISafetyFrameworkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "AI safety framework", path: "/legal/ai-safety-framework" })} />
      <PageHero
        kicker="Company"
        title="AI safety framework"
        lede="Every model we release ships behind tiered access, human oversight and this framework, published in full. It says what we commit to, how we check ourselves, and where we still fall short."
        actions={
          <>
            <Link href="/tulips" className={CX.pill}>
              Project Tulips
            </Link>
            <Link href="/company/contact?topic=safety" className={CX.pillGhost}>
              Report a concern
            </Link>
          </>
        }
      />
      <SpecStrip
        items={[
          { label: "Version", value: "2" },
          { label: "Updated", value: "30 November 2026" },
          { label: "Applies to", value: "Every SHV model and system" },
          { label: "Owner", value: "SHV Groups Pvt. Ltd." },
          { label: "Review", value: "At least once a year" },
          { label: "Status", value: "In force" },
        ]}
      />

      <Band>
        <SectionTitle>Why this exists.</SectionTitle>
        <Prose>
          <p>
            Choices made early about how a system is built, who can use it and what it is rewarded for shape how it
            behaves years later, often in ways that are hard to undo. We would rather make those choices in writing,
            in public, before they are tested by a release.
          </p>
          <p>
            This framework is a baseline. It applies to everything we build, from open tools to models we never
            release. Where a product needs stricter rules, those rules are added on top, never in place of these.
          </p>
        </Prose>
      </Band>

      <Band tone="mist">
        <SectionTitle>Our commitments.</SectionTitle>
        <Steps
          items={[
            {
              title: "Capability does not decide release",
              body: "What a system can do and what it is allowed to do are separate questions. A model is released only when we can describe its risks and have tested for them. Some capabilities will never be exposed publicly.",
            },
            {
              title: "Access is tiered",
              body: "Internal research systems, partner deployments and public products sit at different levels. The more capable a system, the narrower its access, the stricter its review and the closer its monitoring.",
            },
            {
              title: "High-stakes uses move slower",
              body: "Where mistakes are hard to reverse, such as decisions about people's health, money or freedom, autonomy, and emotionally sensitive conversations, we release later, to fewer people, with a person in the loop.",
            },
            {
              title: "People can always stop the system",
              body: "When a system's actions have real-world consequences, a person must be able to pause, change or switch it off. Autonomy is added a step at a time, and only after the previous step has held.",
            },
            {
              title: "Tests come first, and we publish results that go against us",
              body: "We fix how a model will be judged before we have results, red-team it before release and keep testing after. If it fails a test we set ourselves, we say so.",
            },
            {
              title: "We publish the test, not the mechanism",
              body: "We describe what each system is for, how far along it is and how it was evaluated. We keep the architecture of private models private, because a recipe for capability can be used without the safeguards.",
            },
            {
              title: "Monitoring looks at systems, not people",
              body: "We watch how our systems behave in aggregate, not what individual users do, and we collect only what that requires. Our privacy policy sets out what we keep and why.",
            },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>How decisions are made today.</SectionTitle>
        <Prose>
          <p>
            SHV is a small team. Today, the founder makes the final decision on releasing any model, after review by
            the people who built and tested it. We know that one person holding that decision is a weakness, and we
            would rather say so than describe a governance structure we do not yet have.
          </p>
          <p>
            Two things are changing it. As the team grows, release authority for high-impact systems will be split so
            that the people who want to ship a model are not the only people who can approve it. And Project Tulips,
            the AGI Safety and Alignment Committee we are convening, is being set up to bring outside review from
            regulators, other labs, universities and engineers. We will update this page when either happens.
          </p>
        </Prose>
      </Band>

      <Band tone="mist">
        <SectionTitle>What we publish, and what we keep.</SectionTitle>
        <Pair
          left={{
            title: "We publish",
            items: [
              "This framework, in full, with every change dated",
              "What each model is for and how far along it is",
              "How each system was evaluated, including failed criteria",
              "Access terms for anything we offer to others",
            ],
          }}
          right={{
            title: "We keep private",
            items: [
              "The architecture and training of private models",
              "Weights we have not chosen to release",
              "Details of safeguards that would help someone remove them",
            ],
          }}
        />
      </Band>

      <Band>
        <SectionTitle>Tools we have built for this.</SectionTitle>
        <Prose>
          <p>Safety is easier to claim than to check, so some of our work is instruments for checking it.</p>
        </Prose>
        <LinkRows
          items={[
            { title: "Veto", note: "An open-source approval layer between AI agents and the actions they take. Anything uncertain goes to a person, and every step is recorded.", href: "/resources/press/annual-report-2026", meta: "Open source" },
            { title: "Arena", note: "A live evaluation, starting with resistance to prompt injection, that cannot be memorised in advance.", href: "/platforms/arena", meta: "Platform" },
            { title: "ECAD", note: "An evidence standard for scientific claims made with machine learning.", href: "/research/ecad", meta: "Research" },
          ]}
        />
      </Band>

      <Band tone="mist">
        <SectionTitle>Raising a concern.</SectionTitle>
        <Points
          items={[
            "If you think one of our systems is unsafe, being misused, or does not meet this framework, tell us through the contact page and choose Safety concern.",
            "If you have found a security vulnerability, do not publish it first. Send the details to contact@shvgroups.com with Security in the subject.",
            "Reports are read by a person, and we will tell you what we did about yours.",
          ]}
        />
        <div className="mt-10">
          <Link href="/company/contact?topic=safety" className={CX.pill}>
            Report a concern
          </Link>
        </div>
      </Band>

      <Band>
        <SectionTitle>Changes to this framework.</SectionTitle>
        <Timeline
          items={[
            { when: "30 November 2026", what: "Version 2. Rewritten as specific commitments, with an honest account of how release decisions are made today." },
            { when: "Earlier", what: "Version 1, our first statement of principles." },
          ]}
        />
      </Band>
    </>
  );
}
