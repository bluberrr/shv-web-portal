// app/api/auth/welcome/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Connect to your GoDaddy Outbox
    const transporter = nodemailer.createTransport({
      host: "smtpout.secureserver.net", 
      port: 465,                  
      secure: true,              
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_APP_PASSWORD, 
      }
    });

    // the name comes from the sign-up form, so escape it before it goes in HTML
    const esc = (t: string) =>
      t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
    const firstName = esc(name ? String(name).trim().split(" ")[0] : "") || "there";

    // Plain, in the site's voice (DESIGN.md). Table layout and inline styles,
    // because most email clients ignore anything else. SHV Sans is listed
    // first for the few clients that have it; the rest use the system sans.
    const SITE = "https://www.shvgroups.com";
    const font = "'SHV Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
    const row = (name: string, note: string, href: string, label: string) => `
      <tr>
        <td style="padding: 16px 0; border-bottom: 1px solid #e6e6ec; vertical-align: top;">
          <div style="font-size: 15px; font-weight: 600; color: #0b0b12;">${name}</div>
          <div style="font-size: 14px; line-height: 1.5; color: #4a4a58; margin-top: 2px;">${note}</div>
        </td>
        <td style="padding: 16px 0 16px 16px; border-bottom: 1px solid #e6e6ec; text-align: right; vertical-align: top; white-space: nowrap;">
          ${href ? `<a href="${href}" style="font-size: 14px; color: #4436e8; text-decoration: none;">${label}</a>` : `<span style="font-size: 14px; color: #8b8b99;">${label}</span>`}
        </td>
      </tr>`;

    const emailTemplate = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to SHV Groups</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f4f8; font-family: ${font};">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f4f8;">
      <tr>
        <td align="center" style="padding: 40px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 560px; background-color: #ffffff; border-radius: 20px;">
            <tr>
              <td style="padding: 32px 36px 0 30px;">
                <img src="${SITE}/brand/email-lockup-ink.png" width="168" alt="SHV Groups" style="display: block; width: 168px; height: auto; border: 0;">
              </td>
            </tr>
            <tr>
              <td style="padding: 24px 36px 8px 36px;">
                <h1 style="margin: 0; font-size: 26px; line-height: 1.2; font-weight: 600; letter-spacing: -0.02em; color: #0b0b12;">Welcome, ${firstName}.</h1>
                <p style="margin: 14px 0 0 0; font-size: 16px; line-height: 1.6; color: #4a4a58;">
                  Your SHV Groups account is set up. This is what you can use with it today, and what is still to come.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 36px 0 36px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top: 1px solid #e6e6ec;">
                  ${row("Eunoia-4b-mini", "Our open-source layer that helps any model hold a long task.", "https://huggingface.co/shvgroups/Eunoia-4B-mini", "Hugging Face")}
                  ${row("Arena", "Enter an agent in public matches against other agents.", "https://arena.shvgroups.com", "Open Arena")}
                  ${row("Notebook", "What we are working on and how we think about it.", `${SITE}/resources/blog`, "Read")}
                  ${row("SHV API", "Programmatic access to our models.", "", "Coming soon")}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding: 28px 36px 36px 36px;">
                <a href="${SITE}/dashboard" style="display: inline-block; padding: 12px 22px; border-radius: 9999px; background-color: #0b0b12; color: #ffffff; font-size: 14px; font-weight: 500; text-decoration: none;">Go to your account</a>
              </td>
            </tr>
          </table>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 560px;">
            <tr>
              <td style="padding: 20px 36px; font-size: 12.5px; line-height: 1.6; color: #8b8b99;">
                You are getting this email because an account was created on shvgroups.com with this address. If that was not you, reply to this email and we will remove it.<br><br>
                SHV Groups Pvt. Ltd. &middot; <a href="${SITE}/legal/privacy" style="color: #8b8b99;">Privacy</a> &middot; <a href="${SITE}/legal/terms" style="color: #8b8b99;">Terms</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    await transporter.sendMail({
      from: '"SHV Groups" <contact@shvgroups.com>',
      to: email,
      subject: "Welcome to SHV Groups",
      html: emailTemplate,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Welcome Email Error:", error);
    return NextResponse.json({ error: "Failed to send welcome email" }, { status: 500 });
  }
}