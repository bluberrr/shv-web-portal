// src/lib/seo.ts
//
// ONE HELPER FOR EVERY PAGE'S <head>.
//
//   export const metadata = pageMeta({
//     title: "Models",
//     description: "...",
//     path: "/models",
//     image: "models",          // a media.ts key or an OG_CARDS id
//   });
//
// It sets the title, description, canonical URL, Open Graph (Facebook,
// LinkedIn, WhatsApp, Slack, iMessage) and Twitter / X tags together, so no
// page can end up half-done or inherit the homepage's preview by accident.
// (Next replaces a parent's openGraph wholesale when a page sets its own, so
// partial openGraph objects silently lose the image. This avoids that.)
//
// Structured data for Google (breadcrumbs, articles, the organisation) is
// built here too and rendered with <JsonLd> from components/seo/JsonLd.
import type { Metadata } from "next";
import { ogAlt, ogPath, OG_SIZE, type OgKey } from "./og";

export const SITE = {
  name: "SHV Groups",
  legalName: "SHV Groups Private Limited",
  /** Canonical origin. Every URL the site publishes uses this host. */
  url: "https://www.shvgroups.com",
  title: "SHV Groups · Where intelligence meets Presence",
  description:
    "SHV Groups is an AI research lab building safe, efficient general intelligence: small reasoning models, emotional systems and open tools for people.",
  locale: "en_IN",
  twitter: "@shvgroups", // matches the footer link
  founder: "Shaurya Verma",
  email: "contact@shvgroups.com",
  logo: "/brand/shv-logo-512.png",
  sameAs: [
    "https://www.linkedin.com/company/shv-groups",
    "https://www.instagram.com/shvgroups",
    "https://x.com/shvgroups",
    "https://github.com/SHVGroups",
  ],
} as const;

/** Absolute URL for a site path. */
export function absolute(path = "/") {
  return new URL(path, SITE.url).toString();
}

/**
 * Search results cut descriptions at about 155 to 160 characters. Longer
 * text (an article dek, a long lede) is trimmed on a word boundary.
 */
export function clip(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

type PageMetaInput = {
  /** Page name. Becomes "<title> · SHV Groups" unless `absoluteTitle`. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Site path, e.g. "/models/eunoia-zeta". Used for the canonical URL. */
  path: string;
  /** Share image: a key from content/media.ts or an OG_CARDS id. */
  image?: OgKey;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  /** Keep the page out of search results (it still works as a link). */
  noindex?: boolean;
};

export function pageMeta(m: PageMetaInput): Metadata {
  const full = m.absoluteTitle ? m.title : `${m.title} · ${SITE.name}`;
  const description = clip(m.description);
  const key = m.image ?? "home";
  const image = {
    url: ogPath(key),
    width: OG_SIZE.width,
    height: OG_SIZE.height,
    alt: ogAlt(key),
    type: "image/jpeg",
  };

  return {
    title: { absolute: full },
    description,
    alternates: { canonical: m.path },
    authors: m.authors?.map((name) => ({ name })),
    keywords: m.tags,
    robots: m.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: m.type ?? "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url: m.path,
      // the brand already shows as og:site_name, so the share title is just the page
      title: m.title,
      description,
      images: [image],
      ...(m.type === "article"
        ? {
            publishedTime: m.publishedTime,
            modifiedTime: m.modifiedTime ?? m.publishedTime,
            authors: m.authors,
            section: m.section,
            tags: m.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitter,
      creator: SITE.twitter,
      title: m.title,
      description,
      images: [image],
    },
  };
}

/* ======================================================= structured data */
// Rendered server side as <script type="application/ld+json">, so Google
// reads it on the first fetch. Shapes follow schema.org.

type Crumb = { name: string; path: string };

/** Home > Section > Page. Home is added automatically. */
export function breadcrumbs(...trail: Crumb[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

export function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: absolute(SITE.logo), width: 512, height: 504 },
    description: SITE.description,
    founder: { "@type": "Person", name: SITE.founder },
    email: SITE.email,
    address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
    sameAs: SITE.sameAs,
  };
}

export function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Blog posts (Article) and press items (NewsArticle). */
export function article(a: {
  kind?: "Article" | "NewsArticle" | "BlogPosting";
  title: string;
  description: string;
  path: string;
  image: OgKey;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  section?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": a.kind ?? "Article",
    headline: a.title.slice(0, 110),
    description: clip(a.description),
    url: absolute(a.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": absolute(a.path) },
    image: [absolute(ogPath(a.image))],
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    articleSection: a.section,
    inLanguage: "en",
    author: a.author
      ? { "@type": "Person", name: a.author, url: absolute("/company/founder") }
      : { "@id": `${SITE.url}/#organization` },
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** A model or software release. */
export function software(s: { name: string; description: string; path: string; image: OgKey; license?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: s.name,
    description: clip(s.description),
    url: absolute(s.path),
    image: absolute(ogPath(s.image)),
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    license: s.license,
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}
