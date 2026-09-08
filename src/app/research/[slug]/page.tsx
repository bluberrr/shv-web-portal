// src/app/research/[slug]/page.tsx
import { notFound } from "next/navigation";
import { PageHero, Band, SectionTitle, Prose, MediaFrame, Disclosure } from "../../../components/page/PageKit";
import { RESEARCH } from "../../../content/catalog";

export function generateStaticParams() {
  return RESEARCH.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = RESEARCH.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — SHV Research`, description: p.summary } : {};
}

export default async function PaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = RESEARCH.find((p) => p.slug === slug);
  if (!paper) notFound();

  return (
    <>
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