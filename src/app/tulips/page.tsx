// src/app/tulips/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, Points, NotFor } from "../../components/page/PageKit";
import { TULIPS_INTRO, TULIPS_SECTIONS } from "../../content/tulips";
import { CX } from "../../lib/shv";
import { Metadata } from "next";

export const metadata: Metadata = {
  // Set your production domain as the metadataBase so relative URLs resolve automatically
  metadataBase: new URL("https://shvgroups.com"), 
  title: "Project Tulips · SHV Groups",
  description:
    "The Eunoia Foundation AGI Safety and Alignment Committee. Whether advanced AI serves people or stands in for them, and what building it costs the planet.",
  openGraph: {
    title: "Project Tulips · SHV Groups",
    description:
      "The Eunoia Foundation AGI Safety and Alignment Committee.",
    url: "/tulips",
    siteName: "SHV Groups",
    images: [
      {
        url: "/video/tulipbloomblurredgif.gif", // Next.js prepends metadataBase
        width: 1200,
        height: 630,
        alt: "Project Tulips",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Tulips · SHV Groups",
    description:
      "The Eunoia Foundation AGI Safety and Alignment Committee.",
    images: ["/video/tulipbloomblurredgif.gif"],
  },
};

export default function TulipsPage() {
  return (
    <>
      <PageHero
        kicker={TULIPS_INTRO.kicker}
        title={TULIPS_INTRO.title}
        lede={TULIPS_INTRO.lede}
        status="In research"
        actions={
          <>
            <Link href="/tulips/join" className={CX.pill}>
              Join the committee
            </Link>
            <Link href="/tulips/charter" className={CX.pillGhost}>
              Read the charter
            </Link>
            <Link href="/legal/ai-safety-framework" className={CX.pillGhost}>
              Read our AI safety framework
            </Link>
          </>
        }
      />

      {/* GIF Section */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <img
          src="/video/tulipbloomblurredgif.gif"
          alt="Tulip blooming animation"
          className="mt-12 w-full rounded-[26px] object-cover sm:mt-16"
        />
      </div>

      {TULIPS_SECTIONS.map((s, i) => (
        <Band key={s.heading} tone={i % 2 === 1 ? "mist" : "paper"}>
          <SectionTitle>{s.heading}</SectionTitle>
          <div className="mt-8 max-w-[64ch] space-y-6 text-[17.5px] leading-[1.66] text-neutral-700">
            {s.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {s.points && <Points items={s.points} />}
        </Band>
      ))}

      <Band>
        <NotFor
          title="Committee"
          items={[
            "We cannot share the member list, because the committee has not been formed yet, we are currently reviewing and finalizing the committee structure to make sure it meets our standards, and has impact on the work. Any new update will be shared on this page.",
            "No completed outputs. The charter states what the committee is bound to, not what it has done.",
          ]}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/tulips/join" className={CX.pill}>
            Apply to contribute
          </Link>
          <Link href="/tulips/charter" className={CX.pillGhost}>
            Read the charter
          </Link>
          <Link href="/legal/ai-safety-framework" className={CX.pillGhost}>
            Read our AI safety framework
          </Link>
        </div>
      </Band>
    </>
  );
}