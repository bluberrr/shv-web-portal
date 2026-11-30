// src/app/divisions/page.tsx
// Grouped by whether the division actually exists yet. Six equal cards implied
// six equal divisions; three of these are running and the rest are research or intent.
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, StatusChip } from "../../components/page/PageKit";
import { DIVISIONS } from "../../content/divisions";
import { Media } from "../../components/media/Media";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Divisions",
  description:
    "How SHV Groups is organised: three divisions running today, one in research and two stated as intent, with a plain note on which is which.",
  path: "/divisions",
  image: "divisions",
});

export default function DivisionsIndex() {
  const active = DIVISIONS.filter((d) => d.status === "Open");
  const ahead = DIVISIONS.filter((d) => d.status !== "Open");

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Divisions", path: "/divisions" })} />
      <PageHero
        title="One company, several frontiers. Three of them running."
        lede="SHV is structured as divisions because the problems are genuinely different. Right now three of them are running and the rest are research or stated intent, and we would rather label that plainly than present six equal cards."
      />

      <Band>
        <SectionTitle>Running today.</SectionTitle>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {active.map((d) => (
            <DivisionCard key={d.slug} d={d} large />
          ))}
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>Where we intend to go.</SectionTitle>
        <Prose>
          <p>
            These divisions have no team and no active programme. The pages describe
            what each is for and why we think it matters, written now so it can be
            held against us later.
          </p>
        </Prose>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ahead.map((d) => (
            <DivisionCard key={d.slug} d={d} />
          ))}
        </div>
      </Band>
    </>
  );
}

function DivisionCard({
  d,
  large = false,
}: {
  d: (typeof DIVISIONS)[number];
  large?: boolean;
}) {
  return (
    <Link
      href={`/divisions/${d.slug}`}
      className={`group flex flex-col overflow-hidden rounded-[26px] ${
        large ? "bg-[#f4f4f8]" : "bg-white"
      }`}
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10]" : "aspect-[16/11]"}`}>
        <Media
          id={d.media}
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
        />
      </div>
      <div className={large ? "p-8" : "p-7"}>
        <StatusChip status={d.status} />
        <h3
          className={`mt-4 font-medium tracking-[-0.025em] ${
            large ? "text-[28px]" : "text-[21px]"
          }`}
        >
          {d.short}
        </h3>
        <p className="mt-2.5 max-w-[40ch] text-[15.5px] leading-[1.5] text-neutral-600">
          {d.summary}
        </p>
      </div>
    </Link>
  );
}
