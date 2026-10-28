// src/lib/account.ts
//
// Small helpers for the account pages. They read the signed-in Firebase
// user through your existing useAuth hook and turn it into plain words.
import type { User } from "firebase/auth";
import { useAuth } from "./firebase/auth";

/** The signed-in user, or null while signing in or signed out. */
export function useAccountUser(): User | null {
  const { user } = useAuth() as { user?: User | null };
  return user ?? null;
}

export function displayName(u: User | null) {
  return u?.displayName?.trim() || u?.email?.split("@")[0] || "Your account";
}

export function initials(u: User | null) {
  const name = displayName(u);
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase())
    .join("")
    .slice(0, 2);
}

/** First 8 characters of the user id, as support asks for it. */
export function shortId(uid?: string) {
  return uid ? uid.slice(0, 8).toUpperCase() : "";
}

export function formatMonth(s?: string | null) {
  if (!s) return "";
  return new Date(s).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export function formatDay(s?: string | null) {
  if (!s) return "";
  return new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDateTime(s?: string | null) {
  if (!s) return "";
  return new Date(s).toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const PROVIDERS: Record<string, string> = {
  "google.com": "Google",
  password: "Email and password",
  "github.com": "GitHub",
  "apple.com": "Apple",
  "microsoft.com": "Microsoft",
  "twitter.com": "X",
  phone: "Phone number",
};

/** How this account signs in, e.g. ["Google"]. */
export function signInMethods(u: User | null) {
  const ids = u?.providerData?.map((p) => p.providerId) ?? [];
  return ids.map((id) => PROVIDERS[id] ?? id);
}

export function hasPassword(u: User | null) {
  return !!u?.providerData?.some((p) => p.providerId === "password");
}
