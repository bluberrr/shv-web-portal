// app/(marketing)/resources/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";

type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  body: string[];
};




const posts: BlogPost[] = [

  {
    slug: "",
    title: "Why emotional AI is more than a feature.",
    href: "/resources/blog/why-emotional-ai-is-more-than-a-feature",
    summary:
      "Emotional intelligence is not a cosmetic layer; it changes what systems are allowed to do.",
    body: [
      "Most systems treat emotional intelligence as an extra mode or UI gesture. SHV treats it as a first-class layer of architecture.",
      "When an AI is aware of tone, attachment, and crisis states, it must carry responsibility. That affects modeling choices, deployment decisions, and who gets access.",
    ],
  },
  {
    slug: "why-emotional-ai-is-more-than-a-feature",
    title: "Why emotional AI is more than a feature.",
    href: "/resources/blog/why-emotional-ai-is-more-than-a-feature",
    summary:
      "Emotional intelligence is not a cosmetic layer; it changes what systems are allowed to do.",
    body: [
      "Most systems treat emotional intelligence as an extra mode or UI gesture. SHV treats it as a first-class layer of architecture.",
      "When an AI is aware of tone, attachment, and crisis states, it must carry responsibility. That affects modeling choices, deployment decisions, and who gets access.",
    ],
  },
  {
    slug: "designing-eunoia-from-theory-to-architecture",
    title: "Designing Eunoia: from theory to architecture.",
    href: "/resources/blog/designing-eunoia-from-theory-to-architecture",
    summary:
      "Eunoia is designed as an evolving engine, not a single frozen checkpoint.",
    body: [
      "The core idea behind Eunoia is generational learning: each version inherits from the last, but is allowed to grow, branch, and experiment.",
      "This requires careful tracking of memory, behavior, and safety constraints so that progress does not mean forgetting or destabilizing what came before.",
    ],
  },
  {
    slug: "utopian-space-as-a-launchpad",
    title: "Utopian Space as a launchpad, not a classroom.",
    href: "/resources/blog/utopian-space-as-a-launchpad",
    summary:
      "The goal of Utopian Space is not certificates; it's to get people building.",
    body: [
      "Classes inside Utopian Space are designed to be slightly uncomfortable—in the sense that they ask for real ownership and commitment, not passive consumption.",
      "People are given context, tools, and standards, then pushed to ship work that could realistically sit next to SHV projects one day.",
    ],
  },
];

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Blog
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="text-sm text-neutral-700">{post.summary}</p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </article>

        <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
          <Link
            href="/resources/blog"
            className="underline-offset-4 hover:underline"
          >
            ← Back to blog
          </Link>
        </div>
      </div>
    </section>
  );
}
