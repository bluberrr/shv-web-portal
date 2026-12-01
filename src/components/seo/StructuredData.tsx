// src/components/seo/StructuredData.tsx
// SHV Groups structured data (schema.org JSON-LD): the company, the founder, the site and the ECAD paper
// as one linked graph. Rendered on the founder page.
// To add your photo later: put it in public/ and add  image: `${SITE}/your-photo.jpg`,
// to the Person block below.

const SITE = "https://www.shvgroups.com";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    // ---------- Organization ----------
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "SHV Groups",
      legalName: "SHV Groups Pvt. Ltd.",
      alternateName: ["SHV", "SHV Group"],
      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/brand/shv-mark-ink.svg`,
      },
      slogan: "Where intelligence meets Presence",
      description:
        "SHV Groups is a human-centric artificial general intelligence research lab based in India, building intelligence that works alongside people to benefit humanity.",
      foundingDate: "2025-11-27",
      founder: { "@id": `${SITE}/#founder` },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      knowsAbout: [
        "Artificial general intelligence",
        "World models",
        "AI safety",
        "Astrophysics",
        "Anomaly detection",
      ],
      department: [
        {
          "@type": "Organization",
          "@id": `${SITE}/#eunoia-labs`,
          name: "Eunoia Labs",
          description: "The AGI research division of SHV Groups.",
          parentOrganization: { "@id": `${SITE}/#organization` },
        },
        {
          "@type": "Organization",
          "@id": `${SITE}/#apeiron`,
          name: "Apeiron, Department of Cosmology and Astrophysics",
          alternateName: "Apeiron DoCA",
          description: "The cosmology and astrophysics department of SHV Groups.",
          parentOrganization: { "@id": `${SITE}/#organization` },
        },
      ],
      memberOf: [
        { "@type": "Organization", name: "NVIDIA Inception" },
        { "@type": "Organization", name: "Startup India" },
      ],
      sameAs: [
        "https://www.wikidata.org/wiki/Q142344815",
        "https://github.com/SHVGroups",
        "https://www.linkedin.com/company/shv-groups",
        "https://x.com/shvgroups",
        "https://www.youtube.com/@SHVGroups",
        "https://www.startupindia.gov.in/bhaskar/profile?bhaskarid=OI-0826-9524LH",
        "https://www.npmjs.com/org/shvgroups",
      ],
    },

    // ---------- Founder ----------
    {
      "@type": "Person",
      "@id": `${SITE}/#founder`,
      name: "Shaurya Verma",
      givenName: "Shaurya",
      familyName: "Verma",
      url: `${SITE}/company/founder`,
      jobTitle: "Founder",
      worksFor: { "@id": `${SITE}/#organization` },
      nationality: { "@type": "Country", name: "India" },
      description:
        "Indian AI researcher and founder of SHV Groups. His research aims at safe general intelligence that works alongside people, combining human creativity and judgement with machine-scale reasoning, rather than replacing them.",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Madras",
        sameAs: "https://en.wikipedia.org/wiki/IIT_Madras",
      },
      knowsAbout: [
        "Artificial general intelligence",
        "World models",
        "Machine learning",
        "AI safety",
        "Anomaly detection",
        "Astronomical data analysis",
      ],
      sameAs: [
        "https://www.wikidata.org/wiki/Q142344715",
        "https://orcid.org/0009-0001-2795-5726",
        "https://github.com/Shv-tech",
        "https://www.linkedin.com/in/shaurya-verma-759a2824a",
      ],
    },

    // ---------- Website ----------
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "SHV Groups",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en",
    },

    // ---------- ECAD paper ----------
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE}/research/ecad#paper`,
      name: "Evidence-Carrying Anomaly Discovery: Error-controlled, cross-instrument discovery of unusual objects in space telescope imaging, with a pre-registered protocol and a simulation study",
      headline: "Evidence-Carrying Anomaly Discovery (ECAD)",
      alternateName: "ECAD",
      url: `${SITE}/research/ecad`,
      datePublished: "2026-11-02",
      author: [{ "@id": `${SITE}/#founder` }],
      sourceOrganization: { "@id": `${SITE}/#apeiron` },
      publisher: { "@type": "Organization", name: "Zenodo" },
      identifier: {
        "@type": "PropertyValue",
        propertyID: "DOI",
        value: "10.5281/zenodo.23883469",
      },
      license: "https://creativecommons.org/licenses/by/4.0/",
      isAccessibleForFree: true,
      about: ["Anomaly detection", "Astronomical surveys", "False discovery rate"],
      sameAs: [
        "https://doi.org/10.5281/zenodo.23883469",
        "https://zenodo.org/records/23883469",
        "https://www.wikidata.org/wiki/Q142344472",
      ],
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops any string from closing the script tag early (Next.js recommendation).
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}