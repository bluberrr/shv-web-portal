// src/app/models/[slug]/page.tsx
import { notFound } from "next/navigation";
import { EntryPage } from "../../../components/page/EntryPage";
import { MODELS } from "../../../content/catalog";
import { TransferCurveFigure } from "../../../components/figures/Figures";

export function generateStaticParams() {
  // eunoia-omega has its own folder and page; don't generate it twice.
  return MODELS.filter((m) => m.slug !== "eunoia-omega").map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MODELS.find((x) => x.slug === slug);
  return m ? { title: `${m.name} — SHV Groups`, description: m.lede } : {};
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = MODELS.find((m) => m.slug === slug);
  if (!entry) notFound();
  return (
    <EntryPage
      entry={entry}
      figure={entry.slug === "eunoia-omega" ? <TransferCurveFigure /> : undefined}
    />
  );
}