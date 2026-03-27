// components/layout/Footer.tsx
import Link from "next/link";

const footerColumns = [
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
    title: "Products",
    links: [
      { label: "Eunoia AGI", href: "/products/eunoia" },
      { label: "Velin", href: "/products/velin" },
      { label: "MG-SGLoRA", href: "/products/mg-sglora" },
      { label: "Eunoia Sigma", href: "/products/eunoia-sigma" },
      { label: "Eunoia-4b-mini", href: "/products/Eunoia-4b-mini" },
      { label: "All products", href: "/products" },
    ],
  },

  { 
    title: "Research",
    links: [
      { label: "AXIOM", href: "/research/axiom" },
      { label : "More Research", href: "/research" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Utopian Space", href: "/utopian-space" },
      { label: "Developers", href: "/developers" },
      { label: "Talent Launchpad", href: "/utopian-space" },
      { label: "Lokaksema 2026", href: "https://lokaksema.shvgroups.com" },
      { label: "SHV For Developers", href: "https://Developers.shvgroups.com" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Events", href: "/resources/events" },
      { label: "Press", href: "/resources/press" },
      { label: "FAQ", href: "/resources/faq" },
      { label: "Support", href: "/resources/support" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/70 mt-10">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-5 lg:grid-cols-6">
          <div className="md:col-span-2 lg:col-span-2 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              SHV Groups
            </span>
            <p className="max-w-xs text-sm text-neutral-700">
              A multi-division intelligence company building AGI, emotional AI,
              neuroscience systems, and real-world platforms for the next era.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                {col.title}
              </p>
              <ul className="space-y-2 text-sm text-neutral-700">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-neutral-950 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-6 text-xs text-neutral-500 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SHV Groups Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/legal/privacy" className="hover:text-neutral-800">
              Privacy
            </Link>
            <Link href="/legal/terms" className="hover:text-neutral-800">
              Terms
            </Link>
            <Link
              href="/legal/ai-safety-framework"
              className="hover:text-neutral-800"
            >
              AI Safety Framework
            </Link>
          </div>
          {/* Social icons */}
<div className="flex items-center gap-4 mt-6">
  <a
    href="https://www.linkedin.com/company/shv-groups"
    target="_blank"
    rel="noopener noreferrer"
    className="opacity-70 hover:opacity-100 transition-opacity"
  >
    <img
      src="/icons/linkedin.png"
      alt="linkedin Logo"
      aria-label="SHV Groups onLinkedIn"
      className="w-17 h-14"
    />
  </a>

  <a
    href="https://www.instagram.com/p/DRSWeBNkqzb/?igsh=MWp3dWg2cHI2YmFrYw=="
    target="_blank"
    rel="noopener noreferrer"
    className="opacity-100 hover:opacity-100 transition-opacity"
  >
    <img
      src="/icons/instagram.png"
      alt="instagram Logo"
      aria-label="SHV Groups on Instagram"
      className="w-17 h-12"
    />
  </a>

  <a
    href="https://x.com/GroupsShv"
    target="_blank"
    rel="noopener noreferrer"
    className="opacity-300 hover:opacity-100 transition-opacity"
  >
    <img
      src="/icons/x.png"
      alt="x Logo"
      aria-label="SHV Groups on X"
      className="w-16 h-10"
    />
  </a>


      <a
    href="https://github.com/SHVGroups"
    target="_blank"
    rel="noopener noreferrer"
    className="opacity-300 hover:opacity-100 transition-opacity"
  >
    <img
      src="/icons/GIT.png"
      alt="GitHub Logo"
      aria-label="SHV Groups on GitHub"
      className="w-10 h-12"
    />
  </a>
 </div>

        </div>
      </div>
    </footer>
  );
}
