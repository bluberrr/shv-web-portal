// src/app/research/[slug]/page.tsx
import { notFound } from "next/navigation";
import { PageHero, Band, SectionTitle, Prose, MediaFrame, Disclosure } from "../../../components/page/PageKit";
import { RESEARCH } from "../../../content/catalog";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export function generateStaticParams() {
  // ECAD has a dedicated page at /research/ecad
  return RESEARCH.filter((p) => p.slug !== "ecad").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = RESEARCH.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.summary, path: `/research/${p.slug}`, image: p.media });
}

export default async function PaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = RESEARCH.find((p) => p.slug === slug);
  if (!paper) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbs({ name: "Research", path: "/research" }, { name: paper.title, path: `/research/${paper.slug}` })}
      />
      <PageHero kicker={paper.area} title={paper.title} lede={paper.summary} status={paper.status} />
      <Band>
        <SectionTitle>What this work is.</SectionTitle>
        <Prose>
          {paper.paras.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Prose>
        <MediaFrame id={paper.media} ratio="16/9" />
      </Band>
      {paper.disclosure && (
        <Band tone="mist">
          <SectionTitle>What we publish, and what we keep.</SectionTitle>
          <Disclosure {...paper.disclosure} />
        </Band>
      )}
    </>
  );
}
