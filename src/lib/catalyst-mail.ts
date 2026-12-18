// src/lib/catalyst-mail.ts
//
// Catalyst "Stay updated" signups, through Resend (the same service the
// developer site uses). No SDK: plain fetch.
//
// Environment. Set these on THIS site's Vercel project (shvgroups.com). The
// developer site is a separate project, so its variables do not carry over.
//   RESEND_API_KEY               required. The same key as the developer site
//   RESEND_CATALYST_SEGMENT_ID   optional. A segment named "Catalyst 2027"
//   MAIL_FROM                    optional. The same value as the developer
//                                site; Catalyst sends from the same verified
//                                domain, as "SHV Catalyst <catalyst@...>"
//   CATALYST_MAIL_FROM           optional. Overrides the sender completely
//   UNSUBSCRIBE_SECRET           optional. Signs the unsubscribe links
//
// When registration opens, send one broadcast to the "Catalyst 2027" segment
// from Resend. Everyone who signed up here is in it.
import crypto from "node:crypto";

const API = "https://api.resend.com";
const SITE = "https://www.shvgroups.com";

function key() {
  const k = process.env.RESEND_API_KEY;
  if (!k) throw new Error("RESEND_API_KEY is not set");
  return k;
}

async function call(path: string, body: unknown, method = "POST") {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

/**
 * Save the address in the Catalyst segment. Signing up twice is not an error.
 *
 * Resend keeps one contact list for the whole account, so someone already
 * subscribed on the developer site is an existing contact here. `welcome` is
 * true when the address is new to Catalyst, so they still get the welcome
 * email, and false when they had already joined Catalyst before.
 */
export async function saveContact(email: string) {
  const segment = process.env.RESEND_CATALYST_SEGMENT_ID;
  const id = encodeURIComponent(email);
  const body: Record<string, unknown> = { email, unsubscribed: false };
  if (segment) body.segments = [{ id: segment }];
  const r = await call("/contacts", body);
  if (r.ok) return { ok: true, welcome: true };
  if (r.status === 409 || r.status === 422) {
    let welcome = true;
    if (segment) {
      const list = await call(`/contacts/${id}/segments`, undefined, "GET");
      const ids: string[] = Array.isArray(list.data?.data) ? list.data.data.map((s: { id: string }) => s.id) : [];
      if (list.ok && ids.includes(segment)) welcome = false;
      else await call(`/contacts/${id}/segments/${segment}`, {});
    }
    await call(`/contacts/${id}`, { unsubscribed: false }, "PATCH");
    return { ok: true, welcome };
  }
  console.error("catalyst: resend contact failed", r.status, r.data);
  return { ok: false, welcome: false };
}

export async function unsubscribe(email: string) {
  const segment = process.env.RESEND_CATALYST_SEGMENT_ID;
  // leave the Catalyst list only; other SHV lists are not touched
  if (segment) return call(`/contacts/${encodeURIComponent(email)}/segments/${segment}`, {}, "DELETE");
  return call(`/contacts/${encodeURIComponent(email)}`, { unsubscribed: true }, "PATCH");
}

/** Is Resend set up on this deployment? */
export const configured = () => Boolean(process.env.RESEND_API_KEY);

/** Send from the same verified domain as the developer site. */
function sender() {
  if (process.env.CATALYST_MAIL_FROM) return process.env.CATALYST_MAIL_FROM;
  const shared = process.env.MAIL_FROM || "";
  const domain = shared.match(/@([^>\s]+)/)?.[1];
  return `SHV Catalyst <catalyst@${domain || "shvgroups.com"}>`;
}

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; headers?: Record<string, string> }) {
  return call("/emails", {
    from: sender(),
    to: msg.to,
    subject: msg.subject,
    html: msg.html,
    text: msg.text,
    reply_to: "contact@shvgroups.com",
    headers: msg.headers,
  });
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const hits = new Map<string, number[]>();
/** A small per-instance rate limit: n requests per window per key. */
export function limited(id: string, n = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const list = (hits.get(id) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(id, list);
  return list.length > n;
}

/* ------------------------------------------------- signed unsubscribe links */
function secret() {
  return process.env.UNSUBSCRIBE_SECRET || process.env.RESEND_API_KEY || "shv-catalyst";
}
export function token(email: string) {
  return crypto.createHmac("sha256", secret()).update("catalyst:" + email.trim().toLowerCase()).digest("base64url").slice(0, 32);
}
export function validToken(email: string, t: string) {
  const want = token(email);
  return t.length === want.length && crypto.timingSafeEqual(Buffer.from(t), Buffer.from(want));
}
export function unsubscribeUrl(email: string) {
  const e = email.trim().toLowerCase();
  return `${SITE}/api/catalyst/unsubscribe?e=${encodeURIComponent(e)}&t=${token(e)}`;
}

/** A short code printed on the welcome pass, the same for the same address. */
export function passCode(email: string) {
  return "CX27-" + token(email).replace(/[^A-Za-z0-9]/g, "").slice(0, 4).toUpperCase();
}
