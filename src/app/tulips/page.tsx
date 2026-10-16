// src/app/tulips/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle, Points, NotFor } from "../../components/page/PageKit";
import { TULIPS_INTRO, TULIPS_SECTIONS } from "../../content/tulips";
import { CX } from "../../lib/shv";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Project Tulips",
  description:
    "The Eunoia Foundation AGI Safety and Alignment Committee. Whether advanced AI serves people or stands in for them, and what building it costs the planet.",
  path: "/tulips",
  image: "tulips",
});

export default function TulipsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Project Tulips", path: "/tulips" })} />
      <PageHero
        kicker={TULIPS_INTRO.kicker}
        title={TULIPS_INTRO.title}
        lede={TULIPS_INTRO.lede}
        status="In research"
        actions={
          <>
            <Link href="/tulips/join" className={CX.pill}>
              Join the committee
            </Link>
            <Link href="/tulips/charter" className={CX.pillGhost}>
              Read the charter
            </Link>
          </>
        }
      />

      <div className="mx-auto mt-11 max-w-[300ch] space-y-10 text-[17.5px] leading-[1.66] text-neutral-700">
          <img src="/video/tulipbloomblurredgif.gif" alt="Tulips" className="mx-auto mt-12 block w-full max-w-[55rem] rounded-xl border border-neutral-200 shadow-lg shadow-neutral-900/5 dark:border-neutral-800 dark:shadow-black/20" />
      </div>
  
      {TULIPS_SECTIONS.map((s, i) => (
        <Band key={s.heading} tone={i % 2 === 1 ? "mist" : "paper"}>
          <SectionTitle>{s.heading}</SectionTitle>
          <div className="mt-8 max-w-[64ch] space-y-6 text-[17.5px] leading-[1.66] text-neutral-700">
            {s.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {s.points && <Points items={s.points} />}
        </Band>
      ))}

      <Band>
        <NotFor
          title="What this page does not claim"
          items={[
            "No member list, because the committee has not finished assembling one.",
            "No partnerships, advisers or endorsements, because none have been agreed in writing.",
            "No completed outputs. The charter states what the committee is bound to, not what it has done.",
          ]}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/tulips/join" className={CX.pill}>
            Apply to contribute
          </Link>
          <Link href="/tulips/charter" className={CX.pillGhost}>
            Read the charter
          </Link>
        </div>
      </Band>
    </>
  );
}
