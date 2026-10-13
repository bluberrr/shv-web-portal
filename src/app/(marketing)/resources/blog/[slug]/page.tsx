// app/(marketing)/resources/blog/[slug]/page.tsx
//
// One template for every notebook post that has a `body` in
// content/notebook.ts. Posts with their own hand-built page (an `href`) are
// skipped here and keep that page.
//
// Everything is rendered on the server: the full text is in the HTML that
// Google, LinkedIn and WhatsApp fetch, so links preview with the right
// title, description and picture, and the post can be found by search.
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Media } from "../../../../../components/media/Media";
import { JsonLd } from "../../../../../components/seo/JsonLd";
import { ReadingProgress, ShareBar } from "../../../../../components/article/ArticleTools";
import { PostBody } from "../../../../../components/blog/PostBody";
import {
  NOTEBOOK,
  formatDay,
  notebookSorted,
  postDate,
  postHref,
  postTag,
  postText,
  readingTime,
} from "../../../../../content/notebook";
import { absolute, article, breadcrumbs, pageMeta } from "../../../../../lib/seo";
import { CX } from "../../../../../lib/shv";

const hosted = NOTEBOOK.filter((p) => !p.href && p.body);
const find = (slug: string) => hosted.find((x) => x.slug === slug);

export function generateStaticParams() {
  return hosted.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    // the dek, topped up with the opening of the post if it is very short
    description: p.dek.length >= 70 ? p.dek : `${p.dek} ${postText(p)}`,
    path: `/resources/blog/${p.slug}`,
    image: p.media,
    type: "article",
    publishedTime: p.date,
    modifiedTime: p.updated,
    authors: p.author ? [p.author] : undefined,
    section: p.kind,
  });
}

export default async function NotebookPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = find(slug);
  if (!post || !post.body) {
    // old or mistyped capitalisation, e.g. /The-End-Of-Brute-Force-AI
    const match = find(slug.toLowerCase());
    if (match) permanentRedirect(`/resources/blog/${match.slug}`);
    notFound();
  }

  const path = `/resources/blog/${post.slug}`;
  const url = absolute(path);
  const more = notebookSorted()
    .filter((p) => p.slug !== post.slug && p.kind !== "Event")
    .slice(0, 3);

  return (
    <article id="post">
      <ReadingProgress target="#post-body" />
      <JsonLd
        data={[
          breadcrumbs({ name: "Notebook", path: "/resources/blog" }, { name: post.title, path }),
          article({
            kind: "BlogPosting",
            title: post.title,
            description: post.dek,
            path,
            image: post.media,
            datePublished: post.date,
            dateModified: post.updated,
            author: post.author,
            section: post.kind,
          }),
        ]}
      />

      <header className={`${CX.wrap} pb-[clamp(40px,5vw,64px)] pt-[clamp(120px,14vw,190px)]`}>
        <nav aria-label="Breadcrumb" className="text-[14px] text-neutral-500">
          <Link href="/resources/blog" className="transition-colors hover:text-neutral-950">
            Notebook
          </Link>
        </nav>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-neutral-500">
          <span className={CX.chip}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
            {postTag(post)}
          </span>
          {post.date && <time dateTime={post.date}>{postDate(post)}</time>}
          <span aria-hidden>·</span>
          <span>{readingTime(post)}</span>
        </div>
        <h1 className="mt-6 max-w-[22ch] text-[clamp(36px,5vw,68px)] font-medium leading-[1.04] tracking-[-0.04em]">
          {post.title}
        </h1>
        <p className="mt-6 max-w-[54ch] text-[clamp(17px,1.6vw,21px)] leading-[1.5] text-neutral-600">{post.dek}</p>

        <div className="mt-10 flex flex-col gap-6 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          {post.author ? (
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-11 w-11 place-items-center rounded-full bg-[#4436e8] text-[14px] font-medium tracking-[0.02em] text-white"
              >
                {post.author
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div className="leading-tight">
                <p className="text-[15px] text-neutral-950">{post.author}</p>
                <p className="mt-1 text-[13.5px] text-neutral-500">SHV Groups</p>
              </div>
            </div>
          ) : (
            <span />
          )}
          <ShareBar url={url} title={post.title} />
        </div>
      </header>

      <div className={CX.wrap}>
        <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] sm:aspect-[21/9]">
          <Media id={post.media} priority sizes="100vw" />
        </div>
      </div>

      <div id="post-body" className={`${CX.wrap} py-[clamp(64px,8vw,112px)]`}>
        <PostBody blocks={post.body} />

        <footer className="mx-auto mt-16 flex max-w-[680px] flex-col gap-6 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-neutral-500">
            {post.date && <>Published {postDate(post)}</>}
            {post.updated && post.updated !== post.date && <> · Updated {formatDay(post.updated)}</>}
          </p>
          <ShareBar url={url} title={post.title} />
        </footer>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more" className="bg-[#f4f4f8] py-[clamp(72px,9vw,120px)]">
          <div className={CX.wrap}>
            <div className="flex items-end justify-between gap-6">
              <h2 id="more" className="text-[clamp(24px,2.6vw,34px)] font-medium tracking-[-0.025em]">
                More from the notebook
              </h2>
              <Link href="/resources/blog" className="shrink-0 text-[15px] text-neutral-600 transition-colors hover:text-neutral-950">
                All writing
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <Link key={p.slug} href={postHref(p)} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Media
                      id={p.media}
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-4 text-[13.5px] text-neutral-500">
                    {postTag(p)}
                    {p.body && <> · {readingTime(p)}</>}
                  </p>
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
