// POST /api/catalyst/subscribe  { email }  → adds the address to the
// "Catalyst 2027" segment in Resend and sends the welcome email once.
import { NextResponse } from "next/server";
import { EMAIL_RE, configured, limited, passCode, saveContact, sendEmail, unsubscribeUrl } from "../../../../lib/catalyst-mail";
import { catalystWelcomeEmail } from "../../../../lib/catalyst-welcome";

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

  if (!configured()) {
    console.error("catalyst: RESEND_API_KEY is not set on this deployment");
    return NextResponse.json({ error: "We could not add you right now. Please try again shortly, or email contact@shvgroups.com." }, { status: 503 });
  }

  try {
    const r = await saveContact(email);
    if (!r.ok) return NextResponse.json({ error: "We could not add you right now. Please try again later." }, { status: 502 });
    // welcome people new to Catalyst only, so signing up twice does not send twice
    if (r.welcome) {
      const unsub = unsubscribeUrl(email);
      const mail = catalystWelcomeEmail({ email, passCode: passCode(email), unsubscribeUrl: unsub });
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
    return NextResponse.json({ error: "We could not add you right now. Please try again shortly, or email contact@shvgroups.com." }, { status: 503 });
  }
}
