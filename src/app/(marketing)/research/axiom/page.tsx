import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

/* ----------------------------------------
   SEO Metadata
----------------------------------------- */
export const metadata: Metadata = {
  title: "Axiom | Foundational Research System | SHV Groups",
  description:
    "Axiom is SHV Groups’ foundational research system dedicated to the study of convergence, stability, and control in advanced intelligence systems.",
  keywords: [
    "Axiom",
    "SHV Groups Research",
    "Foundational AI Research",
    "AGI Foundations",
    "AI Stability",
    "Convergence in Intelligence",
    "Advanced Intelligence Systems"
  ],
  openGraph: {
    title: "Axiom | Foundational Research System",
    description:
      "Axiom is a core research system within SHV Groups, operating at the level of first principles to ensure coherence and stability in advanced intelligence.",
    url: "https://shvgroups.com/research/axiom",
    siteName: "SHV Groups",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Axiom — Foundational Research System"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Axiom | Foundational Research System",
    description:
      "Foundational research at SHV Groups focused on convergence and stability in advanced intelligence.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

/* ----------------------------------------
   Page Component
----------------------------------------- */
export default function AxiomResearchPage() {
  return (
    <main className="w-full bg-white text-black">
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 text-center">
            Foundational Research System
          </p>

          {/* Logo */}
          <div className="w-full mt--2 flex justify-center">
            <Image
              src="/products/axiom-logo.png"
              alt="Axiom — SHV Groups Foundational Research System"
              width={220}
              height={220}
              priority
            />
          </div>

          {/* Content */}
          <div className="mt-10 flex flex-col gap-8 text-left">

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom is a core research system within SHV Groups.
              It is dedicated to the study of how complex intelligence converges toward stable structure.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom operates at the level of first principles.
              It addresses questions that exist before systems are built, scaled, or deployed.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Mandate
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              As intelligent systems increase in scale, capability alone is insufficient.
              Without foundational constraints, growth leads to fragmentation, instability, and loss of control.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom exists to identify the conditions under which advanced intelligence remains coherent as complexity increases.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Research Focus
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom studies foundational behaviors that govern intelligent systems independent of implementation.
            </p>

            <ul className="list-disc pl-6 text-base md:text-lg text-gray-800 space-y-2">
              <li>Convergence under competing objectives</li>
              <li>The influence of observation on system behavior</li>
              <li>Stability in adaptive and self-modifying intelligence</li>
              <li>Control without direct or continuous instruction</li>
            </ul>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              These behaviors are examined abstractly, prior to application.
              Axiom does not define products.
              It defines the conditions under which products can exist reliably.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Relationship to Other Research
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom informs advanced research across SHV Groups, including applied intelligence systems such as Eunoia.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Applied systems embody conclusions derived from Axiom.
              Axiom remains independent of any single system or implementation.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Disclosure
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom is not a public platform.
              Its research is conducted internally and disclosed selectively when it improves clarity, safety, or alignment.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Certain work remains unpublished by necessity.
              This is consistent with its role.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Status
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Axiom is active and under continuous development.
              Progress is evaluated by internal coherence and long-term stability rather than external milestones.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Position Within SHV Groups
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800 font-medium">
              Axiom sits at the foundation of SHV Groups’ research structure.
              It is not an endpoint.
              It is the ground on which advanced systems are built.
            </p>

          </div>

          {/* Back to Research */}
          <div className="mt-16">
            <Link
              href="/research"
              className="text-sm text-gray-500 hover:text-black transition"
            >
              ← Back to Research
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
