// app/(marketing)/resources/blog/[slug]/page.tsx
//
// One template for every notebook post that has a `body` in
// content/notebook.ts. Posts with their own hand-built page (an `href`) are
// skipped here and keep that page.
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "../../../../../components/media/Media";
import { NOTEBOOK, notebookSorted, postDate, postHref, postTag } from "../../../../../content/notebook";
import { CX } from "../../../../../lib/shv";

const hosted = NOTEBOOK.filter((p) => !p.href && p.body);

export function generateStaticParams() {
  return hosted.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = hosted.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} · SHV Groups`,
    description: p.dek,
    authors: p.author ? [{ name: p.author }] : undefined,
    openGraph: { type: "article", title: p.title, description: p.dek },
  };
}

export default async function NotebookPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = hosted.find((x) => x.slug === slug);
  if (!post || !post.body) notFound();

  const more = notebookSorted().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <header className={`${CX.wrap} pb-[clamp(40px,5vw,64px)] pt-[clamp(120px,14vw,190px)]`}>
        <Link href="/resources/blog" className="text-[14px] text-neutral-500 transition-colors hover:text-neutral-950">
          Notebook
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className={CX.chip}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
            {postTag(post)}
          </span>
          {post.date && (
            <time dateTime={post.date} className="text-[14px] text-neutral-500">
              {postDate(post)}
            </time>
          )}
        </div>
        <h1 className="mt-6 max-w-[20ch] text-[clamp(38px,5.2vw,72px)] font-medium leading-[1.03] tracking-[-0.04em]">
          {post.title}
        </h1>
        <p className="mt-6 max-w-[54ch] text-[clamp(17px,1.6vw,21px)] leading-[1.5] text-neutral-600">{post.dek}</p>
        {post.author && <p className="mt-6 text-[15px] text-neutral-500">{post.author}</p>}
      </header>

      <div className={CX.wrap}>
        <div className="relative aspect-[21/9] overflow-hidden rounded-[28px]">
          <Media id={post.media} priority sizes="100vw" />
        </div>
      </div>

      <div className={`${CX.wrap} py-[clamp(64px,8vw,112px)]`}>
        <div className="mx-auto max-w-[68ch] space-y-6 text-[18px] leading-[1.75] text-neutral-700">
          {post.body.map((b, i) =>
            b.kind === "h" ? (
              <h2 key={i} className="pt-6 text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] text-neutral-950">
                {b.text}
              </h2>
            ) : b.kind === "quote" ? (
              <figure key={i} className="my-10 border-l-2 border-[#4436e8] pl-7">
                <blockquote className="text-[clamp(20px,2vw,24px)] leading-[1.5] tracking-[-0.01em] text-neutral-950">{b.text}</blockquote>
                {b.by && <figcaption className="mt-4 text-[15px] text-neutral-500">{b.by}</figcaption>}
              </figure>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}
        </div>
      </div>

      {more.length > 0 && (
        <section className="bg-[#f4f4f8] py-[clamp(72px,9vw,120px)]">
          <div className={CX.wrap}>
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-medium tracking-[-0.025em]">More from the notebook</h2>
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
                  <p className="mt-4 text-[13.5px] text-neutral-500">{postTag(p)}</p>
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