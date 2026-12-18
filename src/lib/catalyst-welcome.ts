// src/lib/catalyst-welcome.ts
//
// The Catalyst welcome email, sent once when someone joins the list at
// shvgroups.com/catalyst.
//
// Built the way email has to be: tables, inline styles, a 600px column that
// shrinks on phones, and a dark ground on every cell, so mail apps that
// recolour emails keep it dark. Our own pictures live in /public/catalyst;
// the track photographs come from Unsplash's image CDN, as on the page.
//
// To change a date or a line, edit it here. The dates must match
// src/content/catalyst.ts.

const SITE = "https://www.shvgroups.com";
const IMG = `${SITE}/catalyst`;
const FONT = "'SHV Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const INK = "#06060a";
const PANEL = "#101017";
const LINE = "#22222c";
const TEXT = "#ececf2";
const MUTED = "#a1a1b0";
const FAINT = "#6d6d7c";
const VIOLET = "#9b8cff";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function unsplash(key: string, fpX: number, fpY: number) {
  return `https://images.unsplash.com/photo-${key}?fm=jpg&fit=crop&crop=focalpoint&fp-x=${fpX}&fp-y=${fpY}&w=528&h=352&q=70`;
}

const TRACKS = [
  { letter: "A", name: "Oversight and control of agents", line: "Approve, steer, interrupt and audit agents without losing their usefulness.", img: unsplash("1789375697102-ed5b62db7cf6", 0.5, 0.58), alt: "Two pilots at the controls of an airliner" },
  { letter: "B", name: "Human and AI teaming", line: "Find where a person with a model beats both the person and the model alone.", img: unsplash("1571236207041-5fb70cec466e", 0.5, 0.55), alt: "A hand moving a chess piece" },
  { letter: "C", name: "Evaluations and harnesses", line: "Measure what matters and is poorly measured today, reliably.", img: unsplash("1630959305606-3123a081dada", 0.5, 0.35), alt: "A researcher at a microscope" },
  { letter: "D", name: "Open research", line: "Any rigorous project within the theme, held to the same standard.", img: unsplash("1717228359912-e2f6401df18f", 0.6, 0.62), alt: "A telescope under the Milky Way" },
];

const NEXT = [
  { date: "11 January", text: "Registration opens. You get the link that morning, before it is announced anywhere else." },
  { date: "Before 4 February", text: "Partners, judges, mentors and prizes are announced as each is confirmed. Registration closes on 4 February at 23:59." },
  { date: "6 February", text: "Live kickoff and track briefings. The two-week research period begins." },
  { date: "21 February", text: "Submissions close at 23:59. A report, a public repository and an evaluation someone else can rerun." },
  { date: "6 to 8 March", text: "Finalists present live on 6 March. Results, with the reasons for each award, on 8 March." },
  { date: "31 March", text: "The strongest reports are published in the Catalyst 2027 compendium." },
];

const RUBRIC: [string, number][] = [
  ["Rigour of method", 25],
  ["Research question", 20],
  ["Evidence and results", 20],
  ["Reproducibility", 15],
  ["Relevance to the theme", 10],
  ["Clarity of the report", 10],
];

const CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("SHV Catalyst 2027") +
  "&dates=20270206/20270222" +
  "&details=" + encodeURIComponent("Online research hackathon by SHV Groups, 6 to 21 February 2027 (IST). Submissions close 21 February, 23:59 IST.\n" + SITE + "/catalyst") +
  "&location=" + encodeURIComponent("Online");

const divider = (top = 44) =>
  `<tr><td style="padding:${top}px 24px 0;"><div style="height:1px;line-height:1px;font-size:0;background:${LINE};">&nbsp;</div></td></tr>`;

const eyebrow = (s: string) => `<div style="font-size:14px;line-height:1.4;color:${VIOLET};font-weight:500;">${s}</div>`;
const h2 = (s: string) => `<div style="font-size:26px;line-height:1.2;font-weight:600;color:#ffffff;padding-top:8px;letter-spacing:-0.02em;">${s}</div>`;

function track(t: (typeof TRACKS)[number]) {
  return `
<td class="col" width="50%" valign="top" style="width:50%;padding:0 8px 26px;vertical-align:top;font-family:${FONT};">
  <a href="${SITE}/catalyst#tracks" style="text-decoration:none;"><img src="${t.img}" width="264" alt="${t.alt}" style="display:block;width:100%;max-width:264px;height:auto;border:0;border-radius:14px;background:${PANEL};" /></a>
  <div style="font-family:${MONO};font-size:12px;line-height:1.4;color:${VIOLET};padding-top:14px;letter-spacing:0.08em;">TRACK ${t.letter}</div>
  <div style="font-size:17px;line-height:1.3;font-weight:600;color:#ffffff;padding-top:4px;">${t.name}</div>
  <div style="font-size:14.5px;line-height:1.55;color:${MUTED};padding-top:6px;">${t.line}</div>
</td>`;
}

function bar([name, w]: [string, number]) {
  const pct = Math.round((w / 25) * 100);
  return `
<tr><td style="padding:0 0 12px;font-family:${FONT};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td style="font-size:14.5px;line-height:1.4;color:${TEXT};">${name}</td>
    <td align="right" style="font-family:${MONO};font-size:13px;line-height:1.4;color:${MUTED};white-space:nowrap;">${w}</td>
  </tr></table>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:7px;"><tr>
    <td width="${pct}%" height="6" bgcolor="${VIOLET}" style="width:${pct}%;height:6px;line-height:6px;font-size:0;background:${VIOLET};border-radius:3px;">&nbsp;</td>
    ${pct < 100 ? `<td height="6" bgcolor="${PANEL}" style="height:6px;line-height:6px;font-size:0;background:${PANEL};">&nbsp;</td>` : ""}
  </tr></table>
</td></tr>`;
}

function social() {
  const items: [string, string, string][] = [
    ["x", "https://x.com/shvgroups", "X"],
    ["github", "https://github.com/SHVGroups", "GitHub"],
    ["linkedin", "https://www.linkedin.com/company/shv-groups", "LinkedIn"],
    ["instagram", "https://www.instagram.com/groupsshv", "Instagram"],
  ];
  return (
    items
      .map(([n, href, label]) => `<a href="${href}" style="display:inline-block;margin:0 9px;text-decoration:none;"><img src="${SITE}/email/icons/${n}.png" width="18" height="18" alt="${label}" style="display:block;width:18px;height:18px;border:0;" /></a>`)
      .join("") +
    `<a href="${SITE}/catalyst" style="display:inline-block;margin:0 9px;font-family:${FONT};font-size:13px;line-height:18px;color:${MUTED};text-decoration:none;vertical-align:top;">shvgroups.com/catalyst</a>`
  );
}

/**
 * @param email     the address that signed up, printed on the pass
 * @param passCode  a short code unique to the address, e.g. CX27-4F2A
 * @param unsubscribeUrl  signed one-click unsubscribe link
 */
export function catalystWelcomeEmail({ email, passCode, unsubscribeUrl }: { email: string; passCode: string; unsubscribeUrl: string }) {
  const subject = "You're in: SHV Catalyst 2027";
  const preheader = "Your pass, the dates, the four tracks, and how to get ready before registration opens on 11 January.";
  const addr = esc(email);

  const html = `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${subject}</title>
<style>
  @font-face { font-family: 'SHV Sans'; src: url('${SITE}/fonts/SHVSans-Regular.woff2') format('woff2'); font-weight: 400; }
  @font-face { font-family: 'SHV Sans'; src: url('${SITE}/fonts/SHVSans-Medium.woff2') format('woff2'); font-weight: 500; }
  @font-face { font-family: 'SHV Sans'; src: url('${SITE}/fonts/SHVSans-SemiBold.woff2') format('woff2'); font-weight: 600; }
  body { margin: 0; padding: 0; background: ${INK}; }
  a { color: #ffffff; }
  @media (max-width: 520px) {
    .h1 { font-size: 40px !important; }
    .pad { padding-left: 20px !important; padding-right: 20px !important; }
    .col { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box; }
    .col img { max-width: 100% !important; }
    .stub { border-left: 0 !important; border-top: 1px dashed #34344a !important; }
    .big { font-size: 34px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${INK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${INK};">${preheader}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="width:100%;background:${INK};">
<tr><td align="center" bgcolor="${INK}" style="padding:24px 12px 40px;background:${INK};">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<div style="max-width:600px;margin:0 auto;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="width:100%;background:${INK};">

  <tr><td style="padding:4px 4px 22px;">
    <a href="${SITE}" style="text-decoration:none;"><img src="${SITE}/brand/png/shv-lockup-horizontal-small-white.png" width="118" alt="SHV Groups" style="display:block;width:118px;height:auto;border:0;" /></a>
  </td></tr>

  <tr><td style="padding:0;">
    <a href="${SITE}/catalyst" style="text-decoration:none;"><img src="${IMG}/email-hero.jpg" width="600" alt="Two hands drawn in violet pixels, reaching toward each other. SHV Catalyst 2027, 6 to 21 February 2027." style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:20px;background:#0b0a24;" /></a>
  </td></tr>

  <!-- You're in -->
  <tr><td class="pad" align="center" style="padding:40px 28px 0;font-family:${FONT};text-align:center;">
    ${eyebrow("Catalyst 2027")}
    <h1 class="h1" style="margin:14px 0 0;font-size:48px;line-height:1.02;font-weight:600;letter-spacing:-0.035em;color:#ffffff;">You're in.</h1>
    <p style="margin:20px auto 0;max-width:470px;font-size:16.5px;line-height:1.65;color:${MUTED};">
      Thank you for joining the list for SHV Catalyst 2027, a two-week online research hackathon on what people and AI can do together. Registration opens on 11 January, and you will hear from us that morning, before it is announced anywhere else.
    </p>
  </td></tr>

  <!-- The pass -->
  <tr><td class="pad" style="padding:34px 24px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PANEL}" style="width:100%;background:${PANEL};border:1px solid #26263a;border-radius:18px;">
      <tr>
        <td class="col" width="60%" valign="top" style="width:60%;padding:24px 24px 22px;vertical-align:top;font-family:${FONT};">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
            <td style="font-size:12.5px;line-height:1.4;color:${FAINT};">SHV Groups</td>
            <td align="right"><span style="display:inline-block;padding:4px 10px;border:1px solid #34344a;border-radius:999px;font-size:11.5px;line-height:1.3;color:${MUTED};">On the list</span></td>
          </tr></table>
          <div style="font-size:26px;line-height:1.15;font-weight:600;color:#ffffff;padding-top:4px;letter-spacing:-0.02em;">Catalyst 2027</div>
          <div style="font-size:12.5px;line-height:1.4;color:${FAINT};padding-top:22px;">Holder</div>
          <div style="font-size:15px;line-height:1.4;color:${TEXT};padding-top:3px;word-break:break-all;"><a href="mailto:${addr}" style="color:${TEXT};text-decoration:none;">${addr}</a></div>
          <div style="font-size:12.5px;line-height:1.4;color:${FAINT};padding-top:14px;">Pass</div>
          <div style="font-family:${MONO};font-size:15px;line-height:1.4;color:${TEXT};padding-top:3px;letter-spacing:0.06em;">${passCode}</div>
        </td>
        <td class="col stub" width="40%" valign="top" style="width:40%;padding:24px 24px 22px;vertical-align:top;border-left:1px dashed #34344a;font-family:${FONT};">
          <div style="font-size:12.5px;line-height:1.4;color:${FAINT};">Dates</div>
          <div class="big" style="font-size:30px;line-height:1.1;font-weight:600;color:#ffffff;padding-top:4px;letter-spacing:-0.02em;white-space:nowrap;">06 to 21</div>
          <div style="font-size:14px;line-height:1.4;color:${MUTED};padding-top:4px;">February 2027</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;">
            <tr><td style="font-size:13px;line-height:1.9;color:${FAINT};">Format</td><td align="right" style="font-size:13px;line-height:1.9;color:${TEXT};">Online</td></tr>
            <tr><td style="font-size:13px;line-height:1.9;color:${FAINT};">Entry</td><td align="right" style="font-size:13px;line-height:1.9;color:${TEXT};">Free</td></tr>
            <tr><td style="font-size:13px;line-height:1.9;color:${FAINT};">Teams</td><td align="right" style="font-size:13px;line-height:1.9;color:${TEXT};">1 to 4</td></tr>
          </table>
          <img src="${IMG}/email-barcode.png" width="141" height="40" alt="" style="display:block;width:141px;height:40px;border:0;margin-top:14px;" />
        </td>
      </tr>
    </table>
    <div style="font-family:${FONT};font-size:14px;line-height:1.6;color:${MUTED};padding-top:14px;text-align:center;">
      <a href="${CALENDAR}" style="color:#ffffff;text-decoration:none;font-weight:500;">Add 6 to 21 February to your calendar &rarr;</a>
    </div>
  </td></tr>

  ${divider()}

  <!-- The question -->
  <tr><td class="pad" style="padding:40px 24px 0;font-family:${FONT};">
    ${eyebrow("The question")}
    ${h2("Two weeks on one question")}
    <p style="margin:12px 0 0;font-size:15.5px;line-height:1.65;color:${MUTED};">The field measures, in great detail, what models can do on their own. It measures far less about what happens when a person and a model work on the same problem. Every Catalyst project tests one of two questions:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
      <tr><td style="padding:2px 0 2px 18px;border-left:2px solid ${VIOLET};font-size:19px;line-height:1.45;color:#ffffff;">Where does a person working with an AI system achieve more than either could alone?</td></tr>
      <tr><td style="height:16px;line-height:16px;font-size:0;">&nbsp;</td></tr>
      <tr><td style="padding:2px 0 2px 18px;border-left:2px solid ${VIOLET};font-size:19px;line-height:1.45;color:#ffffff;">How does that person stay meaningfully in control when the system acts?</td></tr>
    </table>
    <p style="margin:20px 0 0;font-size:15.5px;line-height:1.65;color:${MUTED};">Teams of one to four design an experiment, run it, and report what they found, failures included. It is judged like a paper, not a demo.</p>
  </td></tr>

  ${divider()}

  <!-- Tracks -->
  <tr><td class="pad" style="padding:40px 24px 22px;font-family:${FONT};">
    ${eyebrow("The four tracks")}
    ${h2("Pick the question you want to answer")}
  </td></tr>
  <tr><td class="pad" style="padding:0 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>${track(TRACKS[0])}${track(TRACKS[1])}</tr>
      <tr>${track(TRACKS[2])}${track(TRACKS[3])}</tr>
    </table>
  </td></tr>
  <tr><td class="pad" style="padding:0 24px;font-family:${FONT};">
    <a href="${SITE}/catalyst#tracks" style="font-size:15px;color:#ffffff;text-decoration:none;font-weight:500;">What a strong entry looks like in each track &rarr;</a>
  </td></tr>

  ${divider()}

  <!-- What happens next -->
  <tr><td class="pad" style="padding:40px 24px 0;font-family:${FONT};">
    ${eyebrow("What happens next")}
    ${h2("From today to the compendium")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
      ${NEXT.map(
        (r, i) => `
      <tr>
        <td valign="top" width="132" style="width:132px;padding:14px 12px 14px 0;border-top:1px solid ${LINE};vertical-align:top;font-size:14px;line-height:1.5;color:${i === 0 ? VIOLET : TEXT};font-weight:500;">${r.date}</td>
        <td valign="top" style="padding:14px 0;border-top:1px solid ${LINE};vertical-align:top;font-size:15px;line-height:1.55;color:${MUTED};">${r.text}</td>
      </tr>`
      ).join("")}
    </table>
    <div style="font-size:12.5px;line-height:1.5;color:${FAINT};padding-top:10px;">All dates 2027, Indian Standard Time.</div>
  </td></tr>

  ${divider()}

  <!-- Judging -->
  <tr><td class="pad" style="padding:40px 24px 0;font-family:${FONT};">
    ${eyebrow("How it is judged")}
    ${h2("The rubric, out of 100")}
    <p style="margin:12px 0 22px;font-size:15.5px;line-height:1.65;color:${MUTED};">Fixed before registration closes and never changed after. Two reviewers score every submission independently, and the top twenty are rerun from their repositories to check the numbers hold.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${RUBRIC.map(bar).join("")}
    </table>
    <p style="margin:10px 0 0;font-size:15.5px;line-height:1.65;color:${MUTED};">A carefully tested negative result scores as highly as a positive one, and there is an award for the most rigorous one.</p>
  </td></tr>

  ${divider()}

  <!-- Get ready -->
  <tr><td class="pad" style="padding:40px 24px 0;font-family:${FONT};">
    ${eyebrow("Before 11 January")}
    ${h2("How to get ready")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;">
      ${[
        ["Find your question", "Read the four tracks and write down one question you would genuinely like answered. Specific beats ambitious."],
        ["Find your team", "One to four people. Solo entries are welcome, and there will be a place to find teammates when registration opens."],
        ["Plan a fair test", "Think about the baseline you would compare against, and how many samples you would need to believe the result."],
        ["Keep the date", "The research period runs 6 to 21 February. Most teams spend a few hours a day, and live sessions are recorded."],
      ]
        .map(
          ([t, b], i) => `
      <tr>
        <td valign="top" width="40" style="width:40px;padding:0 0 18px;vertical-align:top;">
          <div style="width:28px;height:28px;line-height:28px;border-radius:999px;background:${PANEL};border:1px solid #2e2e40;text-align:center;font-family:${MONO};font-size:13px;color:${VIOLET};">${i + 1}</div>
        </td>
        <td valign="top" style="padding:3px 0 18px;vertical-align:top;">
          <div style="font-size:16px;line-height:1.35;font-weight:600;color:#ffffff;">${t}</div>
          <div style="font-size:15px;line-height:1.6;color:${MUTED};padding-top:4px;">${b}</div>
        </td>
      </tr>`
        )
        .join("")}
    </table>
  </td></tr>

  <!-- What you get + TBA -->
  <tr><td class="pad" style="padding:18px 24px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col" width="50%" valign="top" style="width:50%;padding:0 6px 12px 0;vertical-align:top;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PANEL}" style="width:100%;background:${PANEL};border-radius:16px;"><tr><td style="padding:22px;font-family:${FONT};">
          <div style="font-size:16px;line-height:1.35;font-weight:600;color:#ffffff;">What every team gets</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
            ${["Mentor office hours, open to every team", "A certificate for every valid submission", "Full ownership of your work", "A chance at the published compendium"]
              .map((t) => `<tr><td valign="top" width="16" style="width:16px;padding:5px 0 0;vertical-align:top;font-size:14.5px;line-height:1.55;color:${VIOLET};">&#8226;</td><td style="padding:5px 0 0;font-size:14.5px;line-height:1.55;color:${MUTED};">${t}</td></tr>`)
              .join("")}
          </table>
        </td></tr></table>
      </td>
      <td class="col" width="50%" valign="top" style="width:50%;padding:0 0 12px 6px;vertical-align:top;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PANEL}" style="width:100%;background:${PANEL};border-radius:16px;"><tr><td style="padding:22px;font-family:${FONT};">
          <div style="font-size:16px;line-height:1.35;font-weight:600;color:#ffffff;">To be announced</div>
          <div style="font-size:14.5px;line-height:1.65;color:${MUTED};padding-top:10px;">Partners, judges, mentors and prizes are named only once each is confirmed in writing. You will hear as soon as they are.</div>
        </td></tr></table>
      </td>
    </tr></table>
  </td></tr>

  <!-- CTA -->
  <tr><td class="pad" align="center" style="padding:34px 24px 0;text-align:center;font-family:${FONT};">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>
      <td bgcolor="#ffffff" style="border-radius:999px;background:#ffffff;">
        <a href="${SITE}/catalyst" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:15px;line-height:1;font-weight:500;color:#000000;text-decoration:none;border-radius:999px;">Read the full brief</a>
      </td>
    </tr></table>
    <div style="padding-top:16px;">
      <a href="${SITE}/resources/blog/catalyst-2027" style="font-size:15px;color:#ffffff;text-decoration:none;font-weight:500;">Why we are running Catalyst &rarr;</a>
    </div>
  </td></tr>

  <!-- Sign-off -->
  <tr><td class="pad" style="padding:44px 24px 0;font-family:${FONT};">
    <p style="margin:0;font-size:15.5px;line-height:1.65;color:${MUTED};">Questions about the tracks, teams or rules? Reply to this email. A person reads every reply.</p>
    <p style="margin:18px 0 0;font-size:15.5px;line-height:1.5;color:#ffffff;">The Catalyst team<br><span style="color:${MUTED};">SHV Groups</span></p>
  </td></tr>

  ${divider(52)}

  <tr><td align="center" style="padding:28px 24px 0;text-align:center;">${social()}</td></tr>

  <tr><td align="center" style="padding:18px 24px 0;font-family:${FONT};font-size:12px;line-height:1.7;color:${FAINT};text-align:center;">
    SHV Groups Private Limited &middot; South Delhi, Delhi 110017, India<br>
    You are receiving this because ${addr} was entered at shvgroups.com/catalyst.<br>
    <a href="${unsubscribeUrl}" style="color:${MUTED};text-decoration:underline;">Unsubscribe from Catalyst updates</a>
    <span>&nbsp;&middot;&nbsp;</span>
    <a href="${SITE}/legal/privacy" style="color:${MUTED};text-decoration:underline;">Privacy</a>
    <br>Photographs from Unsplash.
  </td></tr>

</table>
</div>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;

  const text = `You're in.

Thank you for joining the list for SHV Catalyst 2027, a two-week online research hackathon on what people and AI can do together. Registration opens on 11 January 2027, and you will hear from us that morning, before it is announced anywhere else.

YOUR PASS
Catalyst 2027 · On the list
Holder: ${email}
Pass: ${passCode}
Dates: 6 to 21 February 2027 · Online · Free · Teams of 1 to 4
Add it to your calendar: ${CALENDAR}

THE QUESTION
Where does a person working with an AI system achieve more than either could alone?
How does that person stay meaningfully in control when the system acts?
Teams design an experiment, run it, and report what they found, failures included. It is judged like a paper, not a demo.

THE FOUR TRACKS
${TRACKS.map((t) => `${t.letter}. ${t.name}: ${t.line}`).join("\n")}
${SITE}/catalyst#tracks

WHAT HAPPENS NEXT (2027, IST)
${NEXT.map((r) => `${r.date}: ${r.text}`).join("\n")}

HOW IT IS JUDGED (out of 100)
${RUBRIC.map(([n, w]) => `${n}: ${w}`).join("\n")}
The top twenty submissions are rerun from their repositories. A carefully tested negative result scores as highly as a positive one.

HOW TO GET READY
1. Find your question. Read the tracks and write down one question you would like answered.
2. Find your team. One to four people; solo entries are welcome.
3. Plan a fair test: a baseline, and enough samples to believe the result.
4. Keep 6 to 21 February free for a few hours a day.

Partners, judges, mentors and prizes are named only once each is confirmed in writing.

Read the full brief: ${SITE}/catalyst
Why we are running Catalyst: ${SITE}/resources/blog/catalyst-2027

Questions? Reply to this email. A person reads every reply.
The Catalyst team, SHV Groups

SHV Groups Private Limited, South Delhi, Delhi 110017, India
Unsubscribe from Catalyst updates: ${unsubscribeUrl}`;

  return { subject, html, text };
}
