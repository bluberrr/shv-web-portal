// src/components/layout/Footer.tsx
//
// Links, routes and socials are exactly as you had them. What changed is the
// layout only:
//   · the brand sits on its own row, and the seven link columns sit below it
//     (seven columns plus a two-wide brand block did not fit a 7-col grid,
//     so the last columns wrapped onto a ragged second row)
//   · phones get two link columns instead of one very long list
//   · any href starting with http opens in a new tab automatically, so the
//     Arena and Developers Platform subdomains no longer need a flag
//   · h-18 / w-18 are not Tailwind v3 classes, so the social tap targets had
//     no size; they are now h-14 w-14 (56px) around the same h-12 icons
import Link from "next/link";
import { Logo } from "../brand/Logo";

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
      { label: "Arena", href: "/platforms/arena" },
      { label: "All systems", href: "/systems" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "ECAD", href: "/research/ecad" },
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
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Arena", href: "https://arena.shvgroups.com" },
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
  { label: "X", href: "https://x.com/shvgroups", icon: "/icons/x.png" },
  { label: "GitHub", href: "https://github.com/SHVGroups", icon: "/icons/GIT.png" },
];

const LINK = "text-[15px] leading-[1.35] text-neutral-600 transition-colors duration-300 hover:text-neutral-950";

const isExternal = (l: { href: string; external?: boolean }) =>
  l.external ?? /^https?:\/\//.test(l.href);

export function Footer() {
  return (
    <footer className="bg-[#f4f4f8]">
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-10 pt-[clamp(64px,9vw,120px)] md:px-8 lg:px-[72px]">
        {/* brand: the full horizontal lockup (220 px wide and up). The file
            carries its own clear space, so -ml lines the mark up with the text. */}
        <div className="max-w-[44ch]">
          <Link href="/" aria-label="SHV Groups, home" className="-ml-[9px] inline-block">
            <Logo kind="lockup" height={64} label="" />
          </Link>
          <p className="mt-4 text-[15.5px] leading-[1.55] text-neutral-600">
            A research lab building safe general intelligence that works alongside people, and the
            platforms that carry it into the world.
          </p>
        </div>

        {/* link columns: 2 on phones, 3 on tablets, 4 on small laptops, all 7 in one row on desktop */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:mt-16 md:gap-x-8 lg:grid-cols-4 xl:grid-cols-7">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 text-[13px] font-medium text-neutral-400">{col.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    {isExternal(link) ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={LINK}>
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
            <Link href="/legal/ai-safety-framework" className="transition-colors hover:text-neutral-950">
              AI Safety Framework
            </Link>
          </div>

          {/* Icon size is the img's h-12. The h-14 w-14 wrapper is the tap
              target and should stay a little larger than the icon. On phones
              the row starts flush left, so the first icon's padding is pulled
              back with -ml-2 to line up with the text above. */}
          <div className="-ml-2 flex items-center gap-1 md:ml-0">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`SHV Groups on ${s.label}`}
                className="grid h-14 w-14 place-items-center rounded-full opacity-60 transition-opacity duration-300 hover:opacity-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.icon} alt="" aria-hidden className="h-12 w-auto" />
              </a>
            ))}
          </div>
        </div>

        {/* the wordmark, across the full width, as the last thing on every page */}
        <div className="mt-[clamp(48px,7vw,96px)]">
          <Logo kind="wordmark" fluid />
        </div>
      </div>
    </footer>
  );
}
