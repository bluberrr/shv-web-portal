// src/components/home/NotebookSection.tsx
//
// "From the notebook" on the homepage: notebook posts and press items in one
// feed. Nothing here is written by hand; it reads content/feed.ts, which
// reads content/notebook.ts and content/press.ts.
//
// The newest item marked `featured: true` (press or notebook) takes the big
// card. Everything else fills the scrolling column, newest first.
import { FeatureScroll } from "./FeatureScroll";
import { homeFeed } from "../../content/feed";

export function NotebookSection() {
  const { featured, rest } = homeFeed();
  if (!featured) return null;

  return (
    <FeatureScroll
      id="notebook"
      heading="From the notebook."
      allHref="/resources/blog"
      allLabel="All writing"
      featured={{
        title: featured.title,
        href: featured.href,
        tag: featured.tag,
        summary: featured.dek,
        media: featured.media,
      }}
      items={rest.map((x) => ({
        title: x.title,
        href: x.href,
        tag: x.tag,
        media: x.media,
      }))}
      topPad={false}
    />
  );
}