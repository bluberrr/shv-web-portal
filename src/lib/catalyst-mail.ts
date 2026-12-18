// src/lib/catalyst-mail.ts
//
// Catalyst "Stay updated" signups, through Resend (the same service the
// developer site uses). No SDK: plain fetch.
//
// Environment (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY               the same key as the developer site
//   RESEND_CATALYST_SEGMENT_ID   a segment named "Catalyst 2027" in Resend
//   CATALYST_MAIL_FROM           optional, defaults to updates@email.shvgroups.com
//   UNSUBSCRIBE_SECRET           optional, signs the unsubscribe links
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
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

/** Save the address in the Catalyst segment. Signing up twice is not an error. */
export async function saveContact(email: string) {
  const segment = process.env.RESEND_CATALYST_SEGMENT_ID;
  const body: Record<string, unknown> = { email, unsubscribed: false };
  if (segment) body.segments = [{ id: segment }];
  const r = await call("/contacts", body);
  if (r.ok) return { ok: true, created: true };
  if (r.status === 409 || r.status === 422) {
    await call(`/contacts/${encodeURIComponent(email)}`, { unsubscribed: false }, "PATCH");
    if (segment) await call(`/contacts/${encodeURIComponent(email)}/segments/${segment}`, {});
    return { ok: true, created: false };
  }
  console.error("catalyst: resend contact failed", r.status, r.data);
  return { ok: false, created: false };
}

export async function unsubscribe(email: string) {
  const segment = process.env.RESEND_CATALYST_SEGMENT_ID;
  // leave the Catalyst list only; other SHV lists are not touched
  if (segment) return call(`/contacts/${encodeURIComponent(email)}/segments/${segment}`, {}, "DELETE");
  return call(`/contacts/${encodeURIComponent(email)}`, { unsubscribed: true }, "PATCH");
}

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; headers?: Record<string, string> }) {
  return call("/emails", {
    from: process.env.CATALYST_MAIL_FROM || "SHV Catalyst <updates@email.shvgroups.com>",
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

/* ------------------------------------------------------ confirmation email */
// Tables and inline styles, so it holds together in Gmail, Outlook and Apple
// Mail. Dark on every cell, so mail apps that force a light theme still keep
// the letters readable.
export function confirmationEmail(unsub: string) {
  const subject = "You are on the list for SHV Catalyst 2027";
  const font = "'SHV Sans', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
  const row = (date: string, text: string) => `
    <tr>
      <td bgcolor="#0b0b10" style="padding:14px 0;border-top:1px solid #1f1f27;width:150px;vertical-align:top;font:400 14px/1.5 ${font};color:#8d8d99;">${date}</td>
      <td bgcolor="#0b0b10" style="padding:14px 0;border-top:1px solid #1f1f27;vertical-align:top;font:400 15px/1.5 ${font};color:#f5f5f7;">${text}</td>
    </tr>`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light">
<title>${subject}</title></head>
<body style="margin:0;padding:0;background:#000000;" bgcolor="#000000">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Registration opens on 11 January 2027. We will write to you that day.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#000000" style="background:#000000;">
<tr><td align="center" style="padding:32px 12px;" bgcolor="#000000">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;" bgcolor="#0b0b10">
  <tr><td bgcolor="#0b0b10" style="padding:28px 36px 0 36px;">
    <img src="${SITE}/brand/png/shv-lockup-horizontal-small-white.png" width="120" alt="SHV Groups" style="display:block;width:120px;height:auto;border:0;">
  </td></tr>
  <tr><td bgcolor="#0b0b10" style="padding:28px 0 0 0;">
    <img src="${SITE}/catalyst/email-figure.jpg" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;">
  </td></tr>
  <tr><td bgcolor="#0b0b10" style="padding:12px 36px 0 36px;">
    <p style="margin:0;font:400 14px/1.5 ${font};color:#8d8d99;">SHV Catalyst 2027</p>
    <h1 style="margin:10px 0 0 0;font:500 30px/1.15 ${font};letter-spacing:-0.02em;color:#ffffff;">You are on the list.</h1>
    <p style="margin:18px 0 0 0;font:400 16px/1.6 ${font};color:#c4c4cc;">Thank you for your interest in Catalyst, a two-week online hackathon where teams study how AI systems can extend what people are able to do, and submit what they find as research.</p>
    <p style="margin:14px 0 0 0;font:400 16px/1.6 ${font};color:#c4c4cc;">We will write to you the day registration opens, and only when there is something you need to know before the event.</p>
  </td></tr>
  <tr><td bgcolor="#0b0b10" style="padding:26px 36px 0 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${row("11 January", "Registration opens. We email you the link that day.")}
      ${row("Before then", "Partners, judges, mentors and prizes are announced as each is confirmed.")}
      ${row("6 to 21 February", "The research period, online and free to enter.")}
    </table>
  </td></tr>
  <tr><td bgcolor="#0b0b10" style="padding:28px 36px 36px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td bgcolor="#ffffff" style="border-radius:999px;">
        <a href="${SITE}/catalyst#tracks" style="display:inline-block;padding:13px 24px;font:500 15px/1 ${font};color:#000000;text-decoration:none;border-radius:999px;">Read the four tracks</a>
      </td>
    </tr></table>
  </td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
  <tr><td bgcolor="#000000" style="padding:22px 36px;font:400 12.5px/1.6 ${font};color:#6f6f7a;">
    You are receiving this because this address was entered at shvgroups.com/catalyst. If that was not you, or you would rather not hear from us,
    <a href="${unsub}" style="color:#a9a9b3;text-decoration:underline;">unsubscribe</a>.<br>
    SHV Groups Private Limited · <a href="mailto:contact@shvgroups.com" style="color:#a9a9b3;text-decoration:none;">contact@shvgroups.com</a>
  </td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body></html>`;
  const text = `You are on the list for SHV Catalyst 2027.

Thank you for your interest in Catalyst, a two-week online hackathon where teams study how AI systems can extend what people are able to do, and submit what they find as research.

We will write to you the day registration opens, and only when there is something you need to know before the event.

11 January: registration opens. We email you the link that day.
Before then: partners, judges, mentors and prizes are announced as each is confirmed.
6 to 21 February: the research period, online and free to enter.

Read the four tracks: ${SITE}/catalyst#tracks

Unsubscribe: ${unsub}
SHV Groups Private Limited · contact@shvgroups.com`;
  return { subject, html, text };
}
