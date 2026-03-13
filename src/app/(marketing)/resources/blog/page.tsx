import Link from "next/link";

const posts = [
  {
    slug: "The-End-of-Brute-Force-AI",
    title: "The End of Brute Force AI",
    summary:
      "Why the future of artificial intelligence may belong to efficient architectures rather than trillion-parameter models.",
    date: "March 12, 2026",
    author: "Shaurya Verma",
  },
  {
    slug: "why-emotional-ai-is-more-than-a-feature",
    title: "Why emotional AI is more than a feature.",
    summary:
      "Looking at emotional intelligence as a core layer of systems, not an add-on.",
    date: "Coming soon",
    author: "SHV Research",
  },
  {
    slug: "designing-eunoia-from-theory-to-architecture",
    title: "Designing Eunoia: from theory to architecture.",
    summary:
      "How SHV thinks about AGI as a generational engine, not a single model.",
    date: "Coming soon",
    author: "SHV Research",
  },
  {
    slug: "utopian-space-as-a-launchpad",
    title: "Utopian Space as a launchpad, not a classroom.",
    summary:
      "Why SHV built Utopian Space and how it treats learners as builders.",
    date: "Coming soon",
    author: "SHV Research",
  },
];

export default function BlogPage() {
  return (
    <section className="section">
      <div className="container space-y-10">

        {/* Header */}
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Blog
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            From the SHV notebook.
          </h1>

          <p className="text-sm text-neutral-700">
            Essays, internal notes, and public thinking about intelligence,
            safety, architecture, and where SHV is headed.
          </p>
        </header>

        {/* Blog Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
              className="card-base flex flex-col justify-between p-6 transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {post.title}
                </h2>

                <p className="text-sm text-neutral-700">
                  {post.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-neutral-500">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>

              <span className="mt-4 text-xs font-medium text-neutral-900">
                Read →
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}