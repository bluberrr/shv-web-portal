// src/lib/catalyst-partner-mail.ts
//
// The two emails behind the partnership form on /catalyst/partners: one to
// the Catalyst team with the enquiry, and a short acknowledgement to the
// person who sent it. Same dark, table-based build as the welcome email.

const SITE = "https://www.shvgroups.com";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif";

export type Enquiry = { name: string; email: string; org: string; role: string; interests: string[]; message: string };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function shell(title: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#06060a;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#06060a" style="background:#06060a;"><tr><td align="center" style="padding:28px 14px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;font-family:${FONT};">
<tr><td style="padding:0 4px 26px;"><img src="${SITE}/brand/png/shv-lockup-horizontal-small-white.png" width="112" alt="SHV Groups" style="display:block;width:112px;height:auto;border:0;"></td></tr>
${body}
<tr><td style="padding:36px 4px 0;font-size:12px;line-height:1.7;color:#6d6d7c;">SHV Groups Private Limited &middot; South Delhi, Delhi 110017, India<br><a href="${SITE}/catalyst/partners" style="color:#a1a1b0;">shvgroups.com/catalyst/partners</a></td></tr>
</table></td></tr></table></body></html>`;
}

const row = (k: string, v: string) =>
  `<tr><td valign="top" width="130" style="width:130px;padding:12px 12px 12px 0;border-top:1px solid #22222c;font-size:13px;line-height:1.5;color:#6d6d7c;">${k}</td><td style="padding:12px 0;border-top:1px solid #22222c;font-size:15px;line-height:1.55;color:#ececf2;">${v}</td></tr>`;

/** To the Catalyst team. Reply goes straight to the enquirer. */
export function enquiryEmail(e: Enquiry) {
  const subject = `Catalyst partnership: ${e.org}`;
  const html = shell(
    subject,
    `<tr><td style="padding:0 4px;">
  <div style="font-size:13px;color:#9b8cff;">New partnership enquiry</div>
  <div style="font-size:26px;line-height:1.2;font-weight:600;color:#fff;padding-top:8px;">${esc(e.org)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
    ${row("Name", esc(e.name))}
    ${row("Email", `<a href="mailto:${esc(e.email)}" style="color:#fff;">${esc(e.email)}</a>`)}
    ${row("Role", esc(e.role || "Not given"))}
    ${row("Could provide", esc(e.interests.join(", ") || "Not given"))}
    ${row("Message", esc(e.message || "None").replace(/\n/g, "<br>"))}
  </table>
  <div style="font-size:13px;line-height:1.6;color:#a1a1b0;padding-top:18px;">Reply to this email to answer ${esc(e.name)} directly.</div>
</td></tr>`,
  );
  const text = `New Catalyst partnership enquiry

Organisation: ${e.org}
Name: ${e.name}
Email: ${e.email}
Role: ${e.role || "Not given"}
Could provide: ${e.interests.join(", ") || "Not given"}

${e.message || "(no message)"}
`;
  return { subject, html, text };
}

/** To the person who wrote in. */
export function acknowledgementEmail(e: Enquiry) {
  const subject = "Your Catalyst 2027 partnership enquiry";
  const first = e.name.split(/\s+/)[0] || e.name;
  const html = shell(
    subject,
    `<tr><td style="padding:0 4px;">
  <div style="font-size:13px;color:#9b8cff;">SHV Catalyst 2027</div>
  <div style="font-size:28px;line-height:1.15;font-weight:600;color:#fff;padding-top:8px;letter-spacing:-0.02em;">Thank you, ${esc(first)}.</div>
  <p style="margin:16px 0 0;font-size:16px;line-height:1.65;color:#a1a1b0;">We have your enquiry on behalf of ${esc(e.org)}. A member of the Catalyst team will reply to you personally. If anything changes in the meantime, reply to this email.</p>
  <p style="margin:16px 0 0;font-size:16px;line-height:1.65;color:#a1a1b0;">Catalyst 2027 is a two-week online research hackathon on what people and AI can do together, 6 to 21 February 2027. Every submission is judged as research, and everything it produces stays public.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
    ${row("You mentioned", esc(e.interests.join(", ") || "Not given"))}
    ${row("Next", "We agree the scope in writing. Partners are named only once confirmed.")}
  </table>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;"><tr><td bgcolor="#ffffff" style="border-radius:999px;background:#fff;">
    <a href="${SITE}/catalyst" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:15px;font-weight:500;color:#000;text-decoration:none;">Read the Catalyst brief</a>
  </td></tr></table>
  <p style="margin:30px 0 0;font-size:15px;line-height:1.5;color:#fff;">The Catalyst team<br><span style="color:#a1a1b0;">SHV Groups</span></p>
</td></tr>`,
  );
  const text = `Thank you, ${first}.

We have your enquiry on behalf of ${e.org}. A member of the Catalyst team will reply to you personally. If anything changes in the meantime, reply to this email.

Catalyst 2027 is a two-week online research hackathon on what people and AI can do together, 6 to 21 February 2027.
You mentioned: ${e.interests.join(", ") || "Not given"}
Next: we agree the scope in writing. Partners are named only once confirmed.

The brief: ${SITE}/catalyst

The Catalyst team, SHV Groups`;
  return { subject, html, text };
}
