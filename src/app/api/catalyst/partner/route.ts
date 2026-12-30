// POST /api/catalyst/partner  { name, email, org, role?, interests[], message? }
// Emails the enquiry to the Catalyst team (reply-to the enquirer) and sends
// the enquirer a short acknowledgement. Nothing is added to any mailing list.
import { NextResponse } from "next/server";
import { EMAIL_RE, configured, limited, sendEmail } from "../../../../lib/catalyst-mail";
import { acknowledgementEmail, enquiryEmail, type Enquiry } from "../../../../lib/catalyst-partner-mail";
import { INTERESTS } from "../../../../content/catalyst-partners";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited("cxp:" + ip, 4)) return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  if (body.company) return NextResponse.json({ ok: true }); // honeypot

  const e: Enquiry = {
    name: clip(body.name, 120),
    email: clip(body.email, 254).toLowerCase(),
    org: clip(body.org, 160),
    role: clip(body.role, 120),
    interests: (Array.isArray(body.interests) ? body.interests : []).map(String).filter((t: string) => INTERESTS.includes(t)),
    message: clip(body.message, 4000),
  };
  if (!e.name) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (!EMAIL_RE.test(e.email)) return NextResponse.json({ error: "That email address does not look right." }, { status: 400 });
  if (!e.org) return NextResponse.json({ error: "Please add your organisation." }, { status: 400 });

  if (!configured()) {
    console.error("catalyst: RESEND_API_KEY is not set on this deployment");
    return NextResponse.json({ error: "We could not send this right now. Please email contact@shvgroups.com, subject “Catalyst partnership”." }, { status: 503 });
  }

  const to = process.env.CATALYST_PARTNER_TO || "contact@shvgroups.com";
  try {
    const team = enquiryEmail(e);
    const sent = await sendEmail({ to, subject: team.subject, html: team.html, text: team.text, replyTo: e.email });
    if (!sent.ok) {
      console.error("catalyst: partner enquiry failed", sent.status, sent.data);
      return NextResponse.json({ error: "We could not send this right now. Please email contact@shvgroups.com." }, { status: 502 });
    }
    const ack = acknowledgementEmail(e);
    const a = await sendEmail({ to: e.email, subject: ack.subject, html: ack.html, text: ack.text });
    if (!a.ok) console.error("catalyst: partner acknowledgement failed", a.status, a.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("catalyst: partner enquiry error", err);
    return NextResponse.json({ error: "We could not send this right now. Please email contact@shvgroups.com." }, { status: 503 });
  }
}
