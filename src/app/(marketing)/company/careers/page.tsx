// src/app/(marketing)/company/careers/page.tsx
//
// No roles are open. When one is, add it to ROLES and the page switches from
// "not hiring" to a list of openings on its own.
import Link from "next/link";
import { PageHero, SpecStrip, Band, SectionTitle, Prose, Points } from "../../../../components/page/PageKit";
import { RouteCards } from "../../../../components/company/CompanyKit";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

type Role = { title: string; team: string; where: string; href: string };

const ROLES: Role[] = [];

export const metadata = pageMeta({
  title: "Careers",
  description:
    "SHV Groups is not hiring right now. How we will hire when we do, what we look for, and how to stay in touch.",
  path: "/company/careers",
});

export default function CareersPage() {
  const hiring = ROLES.length > 0;
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "Careers", path: "/company/careers" })} />
      <PageHero
        kicker="Careers"
        title={hiring ? "Work on general intelligence with us." : "We are not hiring right now."}
        lede={
          hiring
            ? "SHV is a small team on purpose. Every role below is real and open today."
            : "SHV is a small team on purpose, and every role we open will be listed here first. Until then, here is what working here will be like and how to stay in touch."
        }
        actions={
          <>
            <Link href="/company/contact?topic=careers" className={CX.pill}>
              Send us a note
            </Link>
            <Link href="/company/about" className={CX.pillGhost}>
              About SHV
            </Link>
          </>
        }
      />
      <SpecStrip
        items={[
          { label: "Open roles", value: hiring ? String(ROLES.length) : "None right now" },
          { label: "Team", value: "Small, by design" },
          { label: "First hires", value: "Research, engineering, design" },
          { label: "Based in", value: "India" },
          { label: "Hiring updates", value: "This page" },
        ]}
      />

      {hiring && (
        <Band>
          <SectionTitle>Open roles.</SectionTitle>
          <ul className="mt-10 border-t border-black/[0.09]">
            {ROLES.map((r) => (
              <li key={r.title}>
                <Link
                  href={r.href}
                  className="grid gap-1 border-b border-black/[0.09] py-6 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.6fr)] sm:gap-8"
                >
                  <span className="text-[19px] font-medium tracking-[-0.02em]">{r.title}</span>
                  <span className="text-[16px] text-neutral-600">{r.team}</span>
                  <span className="text-[15px] text-neutral-400">{r.where}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Band>
      )}

      <Band tone={hiring ? "mist" : "paper"}>
        <SectionTitle>What working here will be like.</SectionTitle>
        <Prose>
          <p>
            We intend to stay small, so that the people doing the research are the people making the decisions. That
            shapes everything about how we will work.
          </p>
        </Prose>
        <Points
          items={[
            "You own a problem end to end, from the first sketch to the published result.",
            "We fix how work will be judged before it starts, and we publish results that go against us.",
            "Much of our research is private. You will be trusted with it, and expected to protect it.",
            "We build small, efficient systems on purpose, so craft matters more than compute.",
            "Safety is part of the work, not a review someone else does at the end.",
          ]}
        />
      </Band>

      <Band tone={hiring ? "paper" : "mist"}>
        <SectionTitle>What we will look for.</SectionTitle>
        <Points
          items={[
            "Work you can show us: a paper, a repository, a model, a design, something you built because you wanted to know.",
            "People who think across fields. Some of our best ideas came from neuroscience, physics and psychology rather than machine learning.",
            "Honesty about what you do not know, and about results that did not work.",
            "Care for the people our systems will be used by.",
          ]}
        />
        <p className="mt-8 max-w-[62ch] text-[15.5px] leading-[1.6] text-neutral-500">
          Degrees and titles matter less to us than the work. We will never ask you to pay anything to apply. If
          someone claims to be recruiting for SHV, check this page first: every real role is listed here.
        </p>
      </Band>

      <Band tone={hiring ? "mist" : "paper"}>
        <SectionTitle>Stay in touch.</SectionTitle>
        <RouteCards
          items={[
            {
              title: "Tell us about your work",
              body: "Send a short note with a link to something you have made. We keep every note and come back to them when a role opens. We cannot reply to each one while nothing is open.",
              href: "/company/contact?topic=careers",
              cta: "Send a note",
            },
            {
              title: "Join Project Tulips",
              body: "Researchers, engineers and policy people can apply to contribute to the AGI Safety and Alignment Committee we are convening.",
              href: "/tulips/join",
              cta: "Apply to contribute",
            },
            {
              title: "Read how we think",
              body: "The notebook is the closest thing to a conversation with the team: what we are working on and why.",
              href: "/resources/blog",
              cta: "Open the notebook",
            },
          ]}
        />
      </Band>
    </>
  );
}
