// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Hero } from "../components/home/Hero";
import { ShvInOneLook } from "../components/home/ShvInOneLook";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { ResearchSection as ImportedResearchSection } from "../components/home/ResearchSection";
import { DivisionsSection as ImportedDivisionsSection } from "../components/home/DivisionsSection";
import { UtopianHighlight } from "../components/home/UtopianHighlight";
import { EventsStrip } from "../components/home/EventsStrip";
import { BlogStrip } from "../components/home/BlogStrip"
export default function HomePage() {
  return (
    <>
      <Hero />
      <ShvInOneLook />
      <FeaturedProducts />
      <ImportedResearchSection />
      <ImportedDivisionsSection />
      <UtopianHighlight />
      <EventsStrip />
      <BlogStrip />
    </>
  );
}

function HeroSection() {
  return (
    <section className="section border-b border-neutral-200">
      <div className="container grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div className="space-y-7 fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
            where intelligence
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.3rem]">
            Meets{" "}
            <span className="inline-block underline decoration-neutral-900 decoration-[0.16em] underline-offset-[0.14em]">
              Presence
            </span>
            .
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-neutral-700">
            SHV Groups is a multi-division intelligence lab creating AGI,
            emotional AI, neuroscience-driven systems, and real-world platforms
            for talent, defense, and new industries.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Explore products
            </Link>
            <Link
              href="/developers"
              className="inline-flex items-center justify-center rounded-full border border-neutral-900 px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
            >
              For developers
            </Link>
          </div>

          <div className="mt-2 flex flex-wrap gap-3 text-xs text-neutral-500">
            <span className="uppercase tracking-[0.18em]">AGI</span>
            <span>•</span>
            <span className="uppercase tracking-[0.18em]">Emotional AI</span>
            <span>•</span>
            <span className="uppercase tracking-[0.18em]">Neuroscience</span>
            <span>•</span>
            <span className="uppercase tracking-[0.18em]">Space &amp; Defense</span>
            <span>•</span>
            <span className="uppercase tracking-[0.18em]">Creative Systems</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            {/* Signature dotted sphere graphic.
               Place your asset at /public/graphics/dotted-sphere-main.svg */}
            <Image
              src="/graphics/dotted-sphere-main.svg"
              alt="SHV dotted intelligence sphere"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const shvPillars = [
  {
    title: "AGI & Core Intelligence",
    description:
      "Eunoia and related systems forming the core generational learning intelligence engine.",
    href: "/products/eunoia",
  },
  {
    title: "Emotional AI & Presence",
    description:
      "Velin and emotional agents designed for tone, memory, and human-level attachment.",
    href: "/products/velin",
  },
  {
    title: "Neuroscience & BioEngineering",
    description:
      "Computational neuroscience research and neuro-inspired architectures for AI.",
    href: "/divisions/bioengineering-neural-biology",
  },
  {
    title: "Space, Defense & Robotics",
    description:
      "Autonomous systems, defense intelligence, and robotics built on SHV models.",
    href: "/divisions/space-defense-robotics",
  },
  {
    title: "Creative & Arts Platforms",
    description:
      "Narratives, music, and visual media powered by intelligence-first systems.",
    href: "/divisions/creative-arts",
  },
  {
    title: "Utopian Space & Talent",
    description:
      "A launchpad where people learn, build, and ship with SHV-level intensity.",
    href: "/utopian-space",
  },
];

function ShvInOneLookSection() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Overview
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              SHV in one look
            </h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shvPillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="card-base group flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-700">{pillar.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-medium text-neutral-900">
                Learn more
                <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-neutral-900 text-[0.6rem]">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  {
    name: "Eunoia AGI",
    description:
      "A self-evolving intelligence engine designed for generational learning and world-scale reasoning.",
    href: "/products/eunoia",
    tag: "AGI",
  },
  {
    name: "Velin",
    description:
      "An emotional AI presence capable of tone understanding, contextual memory, and attachment patterns.",
    href: "/products/velin",
    tag: "Emotional AI",
  },
  {
    name: "MG-SGLoRA",
    description:
      "Meta-genetic sparse generalized LoRA, a core optimization layer powering SHV’s models.",
    href: "/products/mg-sglora",
    tag: "Model Infrastructure",
  },
  {
    name: "Eunoia Sigma",
    description:
      "A world-model AI inspired by neuroplasticity, designed for dynamic, evolving understanding.",
    href: "/products/eunoia-sigma",
    tag: "World Model",
  },
];

function FeaturedProductsSection() {
  return (
    <section className="section border-y border-neutral-200 bg-neutral-50/60">
      <div className="container space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Products
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Featured intelligence systems
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:inline-flex"
          >
            View all products
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.name}
              href={product.href}
              className="card-base group flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <span className="rounded-full border border-neutral-200 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-neutral-600">
                  {product.tag}
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-700">
                  {product.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-medium text-neutral-900">
                Learn more
                <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-neutral-900 text-[0.6rem]">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/products"
          className="mt-3 inline-flex text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:hidden"
        >
          View all products
        </Link>
      </div>
    </section>
  );
}

const researchHighlights = [
  {
    slug: "computational-neuroscience-initiative",
    title: "Computational Neuroscience Initiative",
    description:
      "Bridging neural dynamics with AGI architectures to design systems that adapt like brains.",
    category: "Neuroscience",
  },
  {
    slug: "generational-learning-architectures",
    title: "Generational Learning Architectures",
    description:
      "Frameworks for AI that update across eras instead of static model refresh cycles.",
    category: "AGI",
  },
  {
    slug: "emotional-intelligence-in-agents",
    title: "Emotional Intelligence in Agents",
    description:
      "Modeling attachment, tone, and micro-behavior for emotionally grounded AI agents.",
    category: "Emotional AI",
  },
];

function ResearchSection() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] md:items-end">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Research
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Research rooted in neuroscience and AGI.
            </h2>
            <p className="max-w-md text-sm text-neutral-700">
              SHV Groups operates as a research-first lab. Every product begins
              as a rigorous experiment in cognition, behavior, and safety.
            </p>
            <Link
              href="/research"
              className="inline-flex text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Browse all research
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {researchHighlights.map((paper) => (
              <Link
                key={paper.slug}
                href={`/research/${paper.slug}`}
                className="card-base flex flex-col justify-between p-4 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <div className="space-y-2">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                    {paper.category}
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                    {paper.title}
                  </h3>
                  <p className="text-xs text-neutral-700">
                    {paper.description}
                  </p>
                </div>
                <span className="mt-3 text-[0.72rem] font-medium text-neutral-900">
                  Read summary →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DivisionsSection() {
  const divisions = [
    {
      name: "SHV Tech & Research",
      description:
        "Core AGI, emotional intelligence, and foundational AI architectures.",
      href: "/divisions/tech-and-research",
    },
    {
      name: "SHV AI Systems",
      description:
        "Deploying SHV intelligence into products, APIs, and integrated systems.",
      href: "/divisions/ai-systems",
    },
    {
      name: "SHV BioEngineering & Neural Biology",
      description:
        "Neuro-inspired models, brain mapping, and computational neuroscience.",
      href: "/divisions/bioengineering-neural-biology",
    },
    {
      name: "SHV Space, Defense & Robotics",
      description:
        "Autonomous systems for defense, robotics, and off-world scenarios.",
      href: "/divisions/space-defense-robotics",
    },
    {
      name: "SHV Creative & Arts",
      description:
        "New forms of storytelling, music, and cinema powered by intelligence.",
      href: "/divisions/creative-arts",
    },
    {
      name: "Hospitality & Experiences",
      description:
        "Future spaces that merge intelligence, comfort, and human connection.",
      href: "/divisions/hospitality-experiences",
    },
  ];

  return (
    <section className="section border-y border-neutral-200">
      <div className="container space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Divisions
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            One company, many fronts.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => (
            <Link
              key={division.name}
              href={division.href}
              className="card-base group flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {division.name}
                </h3>
                <p className="text-sm text-neutral-700">
                  {division.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-medium text-neutral-900">
                Explore division
                <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-neutral-900 text-[0.6rem]">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function UtopianSpaceSection() {
  return (
    <section className="section bg-neutral-50/80">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)] md:items-center">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Utopian Space
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A launchpad for people who build the future.
          </h2>
          <p className="max-w-md text-sm text-neutral-700">
            Utopian Space is SHV&apos;s platform where people learn, practice,
            and launch their work—combining live classes, intense projects, and
            a pathway to build under SHV labels.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/utopian-space"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Explore Utopian Space
            </Link>
            <Link
              href="/resources/events"
              className="inline-flex items-center justify-center rounded-full border border-neutral-900 px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
            >
              Upcoming events
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card-base p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Live classes
            </p>
            <p className="mt-2 text-sm text-neutral-800">
              Expert-led sessions starting from ₹100, focused on real skills.
            </p>
          </div>
          <div className="card-base p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Projects
            </p>
            <p className="mt-2 text-sm text-neutral-800">
              Build alongside SHV-style systems and ship projects that matter.
            </p>
          </div>
          <div className="card-base p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Launchpad
            </p>
            <p className="mt-2 text-sm text-neutral-800">
              Pathways to join SHV initiatives, divisions, or partner companies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  const events = [
    {
      title: "Eunoia Launch Event",
      date: "Coming 2026",
      description:
        "A live unveiling of the Eunoia AGI system and its core architecture.",
      href: "/resources/events",
    },
    {
      title: "Utopian Space Intensives",
      date: "Ongoing",
      description:
        "High-intensity cohorts for builders across AI, neuroscience, and creative tech.",
      href: "/resources/events",
    },
    {
      title: "SHV Conversations",
      date: "Quarterly",
      description:
        "Invite-only conversations with researchers, founders, and policymakers.",
      href: "/resources/events",
    },
  ];

  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Events
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              What&apos;s happening at SHV.
            </h2>
          </div>
          <Link
            href="/resources/events"
            className="hidden text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:inline-flex"
          >
            View all events
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {events.map((event) => (
            <Link
              key={event.title}
              href={event.href}
              className="card-base flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-2">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  {event.date}
                </p>
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {event.title}
                </h3>
                <p className="text-sm text-neutral-700">{event.description}</p>
              </div>
              <span className="mt-4 text-xs font-medium text-neutral-900">
                View details →
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/resources/events"
          className="mt-3 inline-flex text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:hidden"
        >
          View all events
        </Link>
      </div>
    </section>
  );
}

function BlogSection() {
  const posts = [
    {
      title: "Why emotional AI is more than a feature.",
      slug: "why-emotional-ai-is-more-than-a-feature",
    },
    {
      title: "Designing Eunoia: from theory to architecture.",
      slug: "designing-eunoia-from-theory-to-architecture",
    },
    {
      title: "Building Utopian Space as a launchpad, not a classroom.",
      slug: "utopian-space-as-a-launchpad",
    },
  ];

  return (
    <section className="section border-t border-neutral-200">
      <div className="container space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Stories
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              From the SHV notebook.
            </h2>
          </div>
          <Link
            href="/resources/blog"
            className="hidden text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:inline-flex"
          >
            Read the blog
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
              className="card-base p-4 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                {post.title}
              </h3>
              <p className="mt-2 text-xs text-neutral-600">Read story →</p>
            </Link>
          ))}
        </div>

        <Link
          href="/resources/blog"
          className="mt-2 inline-flex text-sm font-medium text-neutral-900 underline-offset-4 hover:underline md:hidden"
        >
          Read the blog
        </Link>
      </div>
    </section>
  );
}
