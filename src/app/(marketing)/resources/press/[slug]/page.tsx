// app/(marketing)/resources/press/[slug]/page.tsx
//
// One template for every announcement. Items with their own `href` (older
// static routes like legal-press) are skipped here and keep their pages.
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "../../../../../components/media/Media";
import { PRESS, pressHref, formatDate } from "../../../../../content/press";
import { CX } from "../../../../../lib/shv";
import { JsonLd } from "../../../../../components/seo/JsonLd";
import { ReadingProgress, ShareBar } from "../../../../../components/article/ArticleTools";
import { absolute, article, breadcrumbs, pageMeta } from "../../../../../lib/seo";

const hosted = PRESS.filter((p) => !p.href && p.body);

export function generateStaticParams() {
  return hosted.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = hosted.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.dek,
    path: pressHref(p),
    // the card picture (painted background) previews better than the
    // transparent article hero
    image: p.media,
    type: "article",
    publishedTime: p.date,
    section: p.type,
  });
}

export default async function PressArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = hosted.find((x) => x.slug === slug);
  if (!item || !item.body) notFound();

  const others = PRESS.filter((p) => p.slug !== item.slug).slice(0, 3);

  const path = pressHref(item);
  const url = absolute(path);

  return (
    <article>
      <ReadingProgress target="#press-body" />
      <JsonLd
        data={[
          breadcrumbs({ name: "Press", path: "/resources/press" }, { name: item.title, path }),
          article({
            kind: "NewsArticle",
            title: item.title,
            description: item.dek,
            path,
            image: item.media,
            datePublished: item.date,
            section: item.type,
          }),
        ]}
      />
      <header className={`${CX.wrap} pb-[clamp(40px,5vw,64px)] pt-[clamp(120px,14vw,190px)]`}>
        <Link href="/resources/press" className="text-[14px] text-neutral-500 transition-colors hover:text-neutral-950">
          Press
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className={CX.chip}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
            {item.type}
          </span>
          <time dateTime={item.date} className="text-[14px] text-neutral-500">
            {formatDate(item.date)}
          </time>
        </div>
        <h1 className="mt-6 max-w-[18ch] text-[clamp(40px,5.6vw,80px)] font-medium leading-[1.02] tracking-[-0.04em]">
          {item.title}
        </h1>
        <p className="mt-6 max-w-[52ch] text-[clamp(17px,1.6vw,21px)] leading-[1.5] text-neutral-600">{item.dek}</p>
        <ShareBar url={url} title={item.title} className="mt-10 border-t border-neutral-200 pt-6" />
      </header>

      <div className={CX.wrap}>
        <div className="relative aspect-[21/9] overflow-hidden rounded-[28px]">
          <Media id={item.heroMedia ?? item.media} priority sizes="100vw" />
        </div>
      </div>

      <div id="press-body" className={`${CX.wrap} py-[clamp(64px,8vw,112px)]`}>
        <div className="mx-auto max-w-[68ch] space-y-6 text-[18px] leading-[1.7] text-neutral-700">
          {item.body.map((b, i) =>
            b.kind === "h" ? (
              <h2 key={i} className="pt-6 text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] text-neutral-950">
                {b.text}
              </h2>
            ) : b.kind === "quote" ? (
              <figure key={i} className="my-10 border-l-2 border-[#4436e8] pl-7">
                <blockquote className="text-[clamp(20px,2vw,24px)] leading-[1.5] tracking-[-0.01em] text-neutral-950">
                  {b.text}
                </blockquote>
                {b.by && <figcaption className="mt-4 text-[15px] text-neutral-500">{b.by}</figcaption>}
              </figure>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}

          <div className="mt-12 rounded-[22px] bg-[#f4f4f8] p-8">
            <p className="text-[15px] text-neutral-500">Press contact</p>
            <a href="mailto:contact@shvgroups.com" className="mt-1 block text-[19px] font-medium text-neutral-950">
              contact@shvgroups.com
            </a>
          </div>
          <ShareBar url={url} title={item.title} className="!mt-10" />
        </div>
      </div>

      {others.length > 0 && (
        <section className="bg-[#f4f4f8] py-[clamp(72px,9vw,120px)]">
          <div className={CX.wrap}>
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-medium tracking-[-0.025em]">More from the press room</h2>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <Link key={p.slug} href={pressHref(p)} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Media
                      id={p.media}
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-4 text-[13.5px] text-neutral-500">{formatDate(p.date)}</p>
                  <h3 className="mt-1.5 text-[19px] font-medium leading-[1.3] tracking-[-0.02em]">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
