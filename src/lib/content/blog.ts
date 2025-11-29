// lib/content/blog.ts
import type { BlogPost } from "../../types/blog";

const blogPosts: BlogPost[] = [
  {
    slug: "why-emotional-ai-is-more-than-a-feature",
    title: "Why emotional AI is more than a feature.",
    summary:
      "Emotional intelligence is not a cosmetic layer; it changes what systems are allowed to do.",
    publishedAt: "2025-01-10",
    tags: ["emotional-ai", "architecture"],
  },
  {
    slug: "designing-eunoia-from-theory-to-architecture",
    title: "Designing Eunoia: from theory to architecture.",
    summary:
      "How SHV thinks about AGI as a generational engine, not a single model.",
    publishedAt: "2025-02-02",
    tags: ["agi", "eunoia"],
  },
  {
    slug: "utopian-space-as-a-launchpad",
    title: "Utopian Space as a launchpad, not a classroom.",
    summary:
      "Why SHV built Utopian Space and how it treats learners as builders.",
    publishedAt: "2025-02-18",
    tags: ["utopian-space", "learning"],
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
    .slice()
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getLatestBlogPosts(limit = 3): BlogPost[] {
  return getAllBlogPosts().slice(0, limit);
}
