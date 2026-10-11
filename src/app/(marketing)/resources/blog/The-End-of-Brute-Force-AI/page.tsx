// D:\shv-groups-website\src\app\(marketing)\resources\blog\The-End-of-Brute-Force-AI\page.tsx

import BlogClient from "./BlogClient";
import Script from "next/script";

export const metadata = {
  title: "The End of Brute Force: Why the Future of AI Isn't Bigger Models",
  description:
    "Why the next era of AI will be defined by efficient architectures instead of brute force scaling.",

  openGraph: {
    title: "The End of Brute Force: Why the Future of AI Isn't Bigger Models",
    description:
      "Why the next era of AI will be defined by efficient architectures instead of brute force scaling.",
    url: "https://shvgroups.com/resources/blog/The-End-of-Brute-Force-AI",
    siteName: "SHV Groups",
    images: ["/graphics/IMG_20260313_213907_279.png"],
    locale: "en_US",
    type: "article",
  },

  twitter: {
    card: "summary_large_image",
    title: "The End of Brute Force: Why the Future of AI Isn't Bigger Models",
    description:
      "Why the next era of AI will be defined by efficient architectures instead of brute force scaling.",
    images: ["/graphics/IMG_20260313_213907_279.png"],
  },

  authors: [{ name: "Shaurya Verma" }],
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "The End of Brute Force: Why the Future of AI Isn't Bigger Models",
    description:
      "Why the next era of AI will be defined by efficient architectures instead of brute force scaling.",
    image: "/graphics/IMG_20260313_213907_279.png",

    author: {
      "@type": "Person",
      name: "Shaurya Verma",
    },
    publisher: {
      "@type": "Organization",
      name: "SHV Groups",
      logo: {
        "@type": "ImageObject",
        url: "https://shvgroups.com/logo.png",
      },
    },
    datePublished: "2026-03-13",
    dateModified: "2026-03-13",
  };

  return (
    <>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <BlogClient />
    </>
  );
}