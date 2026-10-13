// src/app/research/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, StatusChip } from "../../components/page/PageKit";
import { RESEARCH } from "../../content/catalog";
import { Media } from "../../components/media/Media";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Research",
  description:
    "Research from SHV Groups: Axiom, MG-SGLoRA and CRSTO. A short list, on purpose. We publish when there are results, whichever way they go.",
  path: "/research",
  image: "research",
});

export default function ResearchIndex() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Research", path: "/research" })} />
      <PageHero
        title="We publish when there are results."
        lede="This list is short on purpose. Three programmes are running; several more are not far enough along to be worth anyone's attention yet, and we would rather have an empty page than a speculative one."
      />
      <Band>
        <div className="grid gap-5 lg:grid-cols-3">
          {RESEARCH.map((p) => (
            <Link key={p.slug} href={`/research/${p.slug}`} className="group flex flex-col overflow-hidden rounded-[26px] bg-[#f4f4f8]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Media
                  id={p.media}
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <StatusChip status={p.status} />
                <h2 className="mt-4 text-[24px] font-medium tracking-[-0.025em]">{p.title}</h2>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-neutral-600">{p.summary}</p>
                <span className="mt-5 text-[13.5px] text-neutral-400">{p.area}</span>
              </div>
            </Link>
          ))}
        </div>
      </Band>
      <Band tone="mist">
        <SectionTitle>How we handle unfinished work.</SectionTitle>
        <Prose>
          <p>
            Several programmes here have no page because they have no results. When
            they do, the result goes up whether or not it went the way we hoped. A
            claim that fails its own test is still a finding, and burying it would
            make every other number on this site worth less.
          </p>
        </Prose>
      </Band>
    </>
  );
}
