// types/blog.ts
export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string; // ISO date
  tags?: string[];
}
