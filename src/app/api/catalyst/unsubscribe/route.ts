// The unsubscribe link in Catalyst emails. GET is a click from the email;
// POST is the mail app's own one-click button (RFC 8058).
import { NextResponse } from "next/server";
import { unsubscribe, validToken } from "../../../../lib/catalyst-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handle(req: Request) {
  const url = new URL(req.url);
  const email = (url.searchParams.get("e") || "").toLowerCase();
  const t = url.searchParams.get("t") || "";
  if (!email || !validToken(email, t)) return false;
  const r = await unsubscribe(email).catch(() => ({ ok: false }));
  return r.ok;
}

export async function GET(req: Request) {
  const ok = await handle(req);
  return NextResponse.redirect(new URL(`/catalyst?unsubscribed=${ok ? 1 : 0}`, req.url), 303);
}

export async function POST(req: Request) {
  const ok = await handle(req);
  return new NextResponse(null, { status: ok ? 200 : 400 });
}
