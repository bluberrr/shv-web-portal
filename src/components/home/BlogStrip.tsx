// components/home/BlogStrip.tsx
import Link from "next/link";

const posts = [
  {
    title: "Why emotional AI has to be treated as infrastructure.",
    href: "/resources/blog/why-emotional-ai-is-more-than-a-feature",
  },
  {
    title: "Designing Eunoia as a generational engine.",
    href: "/resources/blog/designing-eunoia-from-theory-to-architecture",
  },
];

export function BlogStrip() {
  return (
    <section className="section">
      <div className="container space-y-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            From the SHV notebook
          </p>
          <Link
            href="/resources/blog"
            className="text-[0.7rem] font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Read all →
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="rounded-xl border border-neutral-200 px-4 py-3 text-xs hover:border-neutral-900 transition-colors"
            >
              <p className="font-medium text-neutral-950">{post.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
