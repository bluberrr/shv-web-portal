// src/app/models/[slug]/page.tsx
import { notFound } from "next/navigation";
import { EntryPage } from "../../../components/page/EntryPage";
import { MODELS } from "../../../content/catalog";
import { TransferCurveFigure } from "../../../components/figures/Figures";
import { pageMeta, breadcrumbs } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export function generateStaticParams() {
  // eunoia-omega has its own folder and page; don't generate it twice.
  return MODELS.filter((m) => m.slug !== "eunoia-omega").map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MODELS.find((x) => x.slug === slug);
  if (!m) return {};
  return pageMeta({ title: m.name, description: m.lede, path: `/models/${m.slug}`, image: m.media });
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = MODELS.find((m) => m.slug === slug);
  if (!entry) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbs(
          { name: "Models", path: "/models" },
          { name: entry.name, path: `/models/${entry.slug}` },
        )}
      />
      <EntryPage
        entry={entry}
        figure={entry.slug === "eunoia-omega" ? <TransferCurveFigure /> : undefined}
      />
    </>
  );
}
