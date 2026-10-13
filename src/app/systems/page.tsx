// src/app/systems/page.tsx
import Link from "next/link";
import { PageHero, Band, StatusChip } from "../../components/page/PageKit";
import { SYSTEMS } from "../../content/catalog";
import { Media } from "../../components/media/Media";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Systems",
  description:
    "Systems from SHV Groups that attach to what you already have or ship as products in their own right, starting with the open Eunoia-4b-mini.",
  path: "/systems",
  image: "systems",
});

export default function SystemsIndex() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Systems", path: "/systems" })} />
      <PageHero
        title="Built to be used, not just published."
        lede="Our research programmes are long. These are the parts that are usable now or close to it: one that wraps a model you already run, one that will ship as a product."
      />
      <Band>
        <div className="grid gap-5 lg:grid-cols-2">
          {SYSTEMS.map((s) => (
            <Link key={s.slug} href={`/systems/${s.slug}`} className="group flex flex-col overflow-hidden rounded-[26px] bg-[#f4f4f8]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Media
                  id={s.media}
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <StatusChip status={s.status} />
                <h2 className="mt-4 text-[30px] font-medium tracking-[-0.028em]">{s.name}</h2>
                <p className="mt-3 max-w-[42ch] text-[16px] leading-[1.5] text-neutral-600">{s.lede}</p>
              </div>
            </Link>
          ))}
        </div>
      </Band>
    </>
  );
}
