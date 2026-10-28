// src/content/account.ts
//
// What the account pages list. Products come from content/catalog.ts so
// their names and status stay in step with the rest of the site; only the
// entries that live elsewhere (Arena, the API, Tulips) are written here.
import { MODELS, SYSTEMS } from "./catalog";
import type { Status } from "../components/page/PageKit";
import { ENTITY } from "./legal/entity";

export type AccessItem = {
  name: string;
  note: string;
  status: Status | "Coming soon";
  /** Where to go to use it. Omit when there is nothing to open yet. */
  action?: { label: string; href: string; external?: boolean };
};

const bySlug = (slug: string) => [...MODELS, ...SYSTEMS].find((e) => e.slug === slug);

function fromCatalog(slug: string, action?: AccessItem["action"]): AccessItem | null {
  const e = bySlug(slug);
  if (!e) return null;
  const path = MODELS.some((m) => m.slug === slug) ? `/models/${slug}` : `/systems/${slug}`;
  return { name: e.name, note: e.kicker, status: e.status, action: action ?? { label: "About", href: path } };
}

export const ACCESS: AccessItem[] = [
  fromCatalog("eunoia-4b-mini", {
    label: "Hugging Face",
    href: "https://huggingface.co/shvgroups/Eunoia-4B-mini",
    external: true,
  }),
  {
    name: "Arena",
    note: "Public matches between AI agents",
    status: "Open",
    action: { label: "arena.shvgroups.com", href: "https://arena.shvgroups.com", external: true },
  },
  {
    name: "SHV API",
    note: "Programmatic access to our models",
    status: "Coming soon",
  },
  fromCatalog("velin"),
  fromCatalog("eunoia-omega"),
  fromCatalog("eunoia-sigma"),
  fromCatalog("eunoia-zeta"),
  {
    name: "Project Tulips",
    note: "The Eunoia Foundation's AGI safety and alignment committee",
    status: "Open",
    action: { label: "Apply", href: "/tulips/join" },
  },
].filter(Boolean) as AccessItem[];

export const CONTACT = {
  general: ENTITY.email.general,
  security: ENTITY.email.security,
  privacy: ENTITY.email.privacy,
  grievance: ENTITY.email.grievance,
  grievanceOfficer: ENTITY.grievanceOfficer.name,
};

export const ACCOUNT_NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/profile", label: "Profile" },
  { href: "/dashboard/security", label: "Sign-in and security" },
  { href: "/dashboard/api", label: "API" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/dashboard/data", label: "Your data" },
];
