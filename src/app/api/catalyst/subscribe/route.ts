// POST /api/catalyst/subscribe  { email }  → adds the address to the
// "Catalyst 2027" segment in Resend and sends one confirmation email.
import { NextResponse } from "next/server";
import { EMAIL_RE, limited, saveContact, sendEmail, confirmationEmail, unsubscribeUrl } from "../../../../lib/catalyst-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited("cx:" + ip)) return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  if (body.company) return NextResponse.json({ ok: true }); // honeypot
  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "That email address does not look right." }, { status: 400 });
  }

  try {
    const r = await saveContact(email);
    if (!r.ok) return NextResponse.json({ error: "We could not add you right now. Please try again later." }, { status: 502 });
    // confirm new signups only, so signing up twice does not send twice
    if (r.created) {
      const unsub = unsubscribeUrl(email);
      const mail = confirmationEmail(unsub);
      const sent = await sendEmail({
        to: email,
        ...mail,
        headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      if (!sent.ok) console.error("catalyst: confirmation failed", sent.status, sent.data);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Signups are not open yet. Email contact@shvgroups.com and we will add you." }, { status: 503 });
  }
}
