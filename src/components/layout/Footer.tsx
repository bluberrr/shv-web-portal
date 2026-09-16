// src/components/layout/Footer.tsx
//
// Routes updated for the new structure: /products is gone, models and systems
// are separate, Utopian Space and Talent Launchpad are removed.
//
// Pages that do not exist yet are marked TODO. They will not 404 silently —
// build them or remove the link before this goes live.
import Link from "next/link";
import { title } from "process";

type Column = {
  title: string;
  links: { label: string; href: string; external?: boolean; todo?: boolean }[];
};

const COLUMNS: Column[] = [
  {
    title: "Models",
    links: [
      { label: "Eunoia", href: "/eunoia" },
      { label: "Eunoia Omega", href: "/models/eunoia-omega" },
      { label: "Eunoia Zeta", href: "/models/eunoia-zeta" },
      { label: "Eunoia Sigma", href: "/models/eunoia-sigma" },
      { label: "All models", href: "/models" },
    ],
  },
  {
    title: "Systems",
    links: [
      { label: "Eunoia-4b-mini", href: "/systems/eunoia-4b-mini" },
      { label: "Velin", href: "/systems/velin" },
      { label: "Arena", href: "/platforms/arena", todo: true },
      { label: "All systems", href: "/systems" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Axiom", href: "/research/axiom" },
      { label: "MG-SGLoRA", href: "/research/mg-sglora" },
      { label: "CRSTO", href: "/research/crsto" },
      { label: "All research", href: "/research" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company/about" },
      { label: "Vision", href: "/company/vision" },
      { label: "Divisions", href: "/divisions" },
      { label: "Careers", href: "/company/careers" },
      { label: "Contact", href: "/company/contact" },
      { label: "Founder", href: "/company/founder" },
    ],
  },
    
{
 
    title: "Eunoia Foundation",
    links: [
      { label: "Project Tulips", href: "/tulips" },
      { label: "Charter", href: "/tulips/charter" },
      { label: "Join the committee", href: "/tulips/join" },


  ]
},

{ 
title: "Platforms",
links: [
      { label: "Arena", href: "https://arena.shvgroups.com", todo: true },
      { label: "Developers Platform", href: "https://developers.shvgroups.com" },
    ],

},

  {
    title: "Resources",
    links: [
      { label: "Notebook", href: "/resources/blog" },
      { label: "Events", href: "/resources/events" },
      { label: "For developers", href: "/developers" },
      { label: "Press", href: "/resources/press" },
      { label: "FAQ", href: "/resources/faq" },
      { label: "Support", href: "/resources/support" },
    ],
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/shv-groups", icon: "/icons/linkedin.png" },
  { label: "Instagram", href: "https://www.instagram.com/shvgroups", icon: "/icons/instagram.png" },
  { label: "X", href: "https://x.com/GroupsShv", icon: "/icons/x.png" },
  { label: "GitHub", href: "https://github.com/SHVGroups", icon: "/icons/GIT.png"  },
];

export function Footer() {
  return (
    <footer className="bg-[#f4f4f8]">
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-12 pt-[clamp(72px,9vw,120px)] md:px-8 lg:px-[72px]">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
          {/* brand */}
          <div className="lg:col-span-2">
            <span className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.22em]">
              SHV GROUPS
            </span>
            <p className="mt-5 max-w-[34ch] text-[15.5px] leading-[1.55] text-neutral-600">
              A research lab building general intelligence, emotional systems, and the
              platforms that carry them into the world.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 text-[13px] font-medium text-neutral-400">{col.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] text-neutral-600 transition-colors duration-300 hover:text-neutral-950"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[15px] text-neutral-600 transition-colors duration-300 hover:text-neutral-950"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col gap-6 border-t border-black/[0.09] pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[13.5px] text-neutral-500">
            © {new Date().getFullYear()} SHV Groups Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] text-neutral-500">
            <Link href="/legal/privacy" className="transition-colors hover:text-neutral-950">
              Privacy
            </Link>
            <Link href="/legal/terms" className="transition-colors hover:text-neutral-950">
              Terms
            </Link>
            <Link
              href="/legal/ai-safety-framework"
              className="transition-colors hover:text-neutral-950"
            >
              AI Safety Framework
            </Link>
          </div>
 {/* Uniform sizing: the old markup used w-17 / opacity-300 (neither is a
              real Tailwind class) and four different heights, which is why the
              icons never lined up. */}
          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`SHV Groups on ${s.label}`}
                className="grid h-18 w-18 place-items-center rounded-full opacity-60 transition-opacity duration-300 hover:opacity-100"
              >
                {/* Icon size lives here. h-7 (28px) is the current setting;
                    h-8 is bigger still. The h-12 w-12 wrapper is the tap
                    target and should stay comfortably larger than the icon. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.icon} alt="" aria-hidden className="h-12 w-auto" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
 