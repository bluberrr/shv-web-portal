// app/(marketing)/resources/blog/page.tsx
//
// The notebook index. Reads content/notebook.ts, like the homepage: the
// featured post gets the large card, the rest sit in a grid, newest first.
// Nothing on this page needs editing when a post is added.
import Link from "next/link";
import { PageHero, Band, SectionTitle } from "../../../../components/page/PageKit";
import { Media } from "../../../../components/media/Media";
import { notebookFeed, postDate, postHref, postTag, readingTime } from "../../../../content/notebook";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";
import { JsonLd } from "../../../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Notebook",
  description:
    "Long-form writing from SHV Groups on intelligence, presence and building AI responsibly: essays, arguments and notes from the lab.",
  path: "/resources/blog",
  image: "notebook",
});

export default function NotebookIndex() {
  const { featured, rest } = notebookFeed();

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Notebook", path: "/resources/blog" })} />
      <PageHero
        kicker="Resources · Notebook"
        title="From the notebook."
        lede="Long-form notes on how we think: arguments we are making, problems we are working on, and the occasional thing we got wrong."
      />

      {featured && (
        <section className={CX.wrap}>
          <Link href={postHref(featured)} className="group grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px]">
              <Media
                id={featured.media}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={CX.chip}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
                  {postTag(featured)}
                </span>
                {featured.date && <span className="text-[14px] text-neutral-500">{postDate(featured)}</span>}
                {featured.body && <span className="text-[14px] text-neutral-500">· {readingTime(featured)}</span>}
              </div>
              <h2 className="mt-5 max-w-[20ch] text-[clamp(30px,3.4vw,48px)] font-medium leading-[1.05] tracking-[-0.03em]">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.6] text-neutral-600">{featured.dek}</p>
              <span className="mt-7 inline-block pb-1 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow duration-500 group-hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
                Read
              </span>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <Band>
          <SectionTitle>More writing</SectionTitle>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} href={postHref(p)} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                  <Media
                    id={p.media}
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[13.5px] text-neutral-500">
                  <span>{postTag(p)}</span>
                  {p.date && p.kind !== "Event" && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{postDate(p)}</span>
                    </>
                  )}
                  {p.body && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{readingTime(p)}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-2 text-[21px] font-medium leading-[1.25] tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-neutral-600">{p.dek}</p>
              </Link>
            ))}
          </div>
        </Band>
      )}
    </>
  );
}
