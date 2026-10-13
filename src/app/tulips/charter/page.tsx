// src/app/tulips/charter/page.tsx
// Numbered articles, set as a document rather than as cards. A charter that
// looks like marketing is not a charter.
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose } from "../../../components/page/PageKit";
import { CHARTER, CHARTER_INTRO } from "../../../content/tulips";
import { CX } from "../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Project Tulips Charter",
  description:
    "The Project Tulips charter: what the committee is for, what it commits to, what it refuses, and how it can be held to both.",
  path: "/tulips/charter",
  image: "charter",
});

export default function CharterPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Project Tulips", path: "/tulips" }, { name: "Charter", path: "/tulips/charter" })} />
      <PageHero
        kicker={CHARTER_INTRO.kicker}
        title={CHARTER_INTRO.title}
        lede={CHARTER_INTRO.lede}
      />

      <Band>
        {/* contents */}
        <nav aria-label="Articles" className="mb-16 max-w-[64ch]">
          <ol className="flex flex-col">
            {CHARTER.map((a) => (
              <li key={a.n} className="border-t border-black/[0.09] last:border-b">
                <a
                  href={`#article-${a.n}`}
                  className="flex items-baseline gap-6 py-3.5 transition-opacity hover:opacity-60"
                >
                  <span className="text-[14px] tabular-nums text-neutral-300">{a.n}</span>
                  <span className="text-[16.5px]">{a.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-16">
          {CHARTER.map((a) => (
            <article key={a.n} id={`article-${a.n}`} className="scroll-mt-32">
              <div className="flex items-baseline gap-5">
                <span className="text-[15px] tabular-nums text-neutral-300">{a.n}</span>
                <h2 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.15] tracking-[-0.025em]">
                  {a.title}
                </h2>
              </div>
              <div className="mt-5 max-w-[64ch] space-y-5 pl-0 text-[17px] leading-[1.66] text-neutral-700 sm:pl-[52px]">
                {a.paras.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>Hold us to it.</SectionTitle>
        <Prose>
          <p>
            Everything above is a commitment rather than a record. If the committee
            publishes a finding without its method, lists an institution that did not
            agree to be listed, or quietly drops a workstream without saying so, that
            is a breach of this document and worth pointing out publicly.
          </p>
        </Prose>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/tulips/join" className={CX.pill}>
            Join the committee
          </Link>
          <Link href="/company/contact" className={CX.pillGhost}>
            Raise something with us
          </Link>
        </div>
      </Band>
    </>
  );
}
