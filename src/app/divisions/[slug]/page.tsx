// src/app/divisions/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Band, SectionTitle } from "../../../components/page/PageKit";
import { Blocks } from "../../../components/page/Blocks";
import { DIVISIONS } from "../../../content/divisions";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export function generateStaticParams() {
  return DIVISIONS.filter((d) => d.slug !== "apeiron").map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DIVISIONS.find((x) => x.slug === slug);
  if (!d) return {};
  return pageMeta({ title: d.name, description: d.summary, path: `/divisions/${d.slug}`, image: d.media });
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DIVISIONS.find((x) => x.slug === slug);
  if (!d) notFound();

  const others = DIVISIONS.filter((x) => x.slug !== d.slug);

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Divisions", path: "/divisions" }, { name: d.name, path: `/divisions/${d.slug}` })} />
      <PageHero kicker="Division" title={d.name} lede={d.lede} status={d.status} />
      <Blocks blocks={d.blocks} />

      <Band tone="mist">
        <SectionTitle>Other divisions</SectionTitle>
        <ul className="mt-10 flex flex-col">
          {others.map((o) => (
            <li key={o.slug} className="border-t border-black/[0.09] last:border-b">
              <Link
                href={`/divisions/${o.slug}`}
                className="group flex flex-wrap items-baseline justify-between gap-4 py-6 transition-colors"
              >
                <span className="text-[20px] font-medium tracking-[-0.02em] transition-opacity group-hover:opacity-60">
                  {o.short}
                </span>
                <span className="text-[15px] text-neutral-500">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
