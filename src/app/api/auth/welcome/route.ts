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

    const firstName = name ? name.split(" ")[0] : "there";

    // The "Billion-Dollar" Welcome Template
    const emailTemplate = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="background-color: #fafafa; padding: 40px 0; margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #eaeaea; border-radius: 12px; overflow: hidden;">
            
            <div style="padding: 40px 40px 0 40px; text-align: center;">
              <img src="https://www.shvgroups.com/og-image.png" alt="SHV Groups" style="height: 48px; width: auto; display: block; margin: 0 auto;" />
            </div>

            <div style="padding: 40px;">
              <h1 style="font-size: 28px; font-weight: 700; margin-bottom: 16px; letter-spacing: -0.02em; color: #171717; text-align: center;">
                Welcome to the Network, ${firstName}.
              </h1>
              <p style="font-size: 16px; line-height: 1.6; color: #404040; margin-bottom: 40px; text-align: center;">
                Your account is now active. Welcome to SHV. You are joining a network dedicated to solving the hardest problems in artificial intelligence. From core foundational models to integrated software ecosystems, this is your portal to our latest research and deployments.
              </p>

              <hr style="border: none; border-top: 1px solid #eaeaea; margin-bottom: 40px;" />

              <h3 style="font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #737373; margin-bottom: 16px; text-align: center;">
                The Ecosystem
              </h3>
              
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 24px;">
                <tr>
                  <td width="50%" align="right" style="padding-right: 8px;">
                    <a href="https://www.shvgroups.com/products/eunoia" target="_blank">
                      <img src="https://www.shvgroups.com/products/eunoia.png" alt="Eunoia Engine" style="display: block; width: 100%; max-width: 250px; border-radius: 8px; border: 1px solid #eaeaea;" />
                    </a>
                  </td>
                  <td width="50%" align="left" style="padding-left: 8px;">
                    <a href="https://www.shvgroups.com/products/velin" target="_blank">
                      <img src="https://www.shvgroups.com/products/velin.png" alt="Velin Framework" style="display: block; width: 100%; max-width: 250px; border-radius: 8px; border: 1px solid #eaeaea;" />
                    </a>
                  </td>
                </tr>
              </table>

              <div style="text-align: center; margin-bottom: 48px;">
                <p style="font-size: 14px; color: #525252; margin-bottom: 16px;">
                  Explore the symbiotic architecture powering our core intelligence engines.
                </p>
                <a href="https://www.shvgroups.com/products" target="_blank" style="display: inline-block; font-size: 13px; font-weight: 600; color: #171717; text-decoration: none; padding: 10px 20px; border-radius: 9999px; border: 1px solid #eaeaea; background: #fafafa;">
                  Explore products &rarr;
                </a>
              </div>

              <h3 style="font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #737373; margin-bottom: 24px; text-align: center;">
                Foundational Research
              </h3>
              
              <div style="border: 1px solid #eaeaea; border-radius: 12px; padding: 32px; text-align: center; margin-bottom: 48px; background-color: #fafafa;">
                <img src="https://www.shvgroups.com/products/axiom-logo.png" alt="Project Axiom" style="display: block; height: 64px; width: auto; margin: 0 auto 24px auto;" />
                <h4 style="margin: 0 0 12px 0; font-size: 18px; color: #171717;">Project Axiom</h4>
                <p style="margin: 0 0 20px 0; font-size: 14px; color: #525252; line-height: 1.6;">
                  Dive into the technical papers and theoretical frameworks defining our mission towards AGI.
                </p>
                <a href="https://www.shvgroups.com/research" target="_blank" style="display: inline-block; font-size: 13px; font-weight: 600; color: #ffffff; background-color: #171717; text-decoration: none; padding: 12px 24px; border-radius: 9999px;">
                  Read the architecture
                </a>
              </div>

              <h3 style="font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #737373; margin-bottom: 16px; text-align: center;">
                Inside the Lab
              </h3>
              
              <a href="https://www.shvgroups.com/resources/blog" target="_blank" style="display: block; text-decoration: none;">
                <img src="https://www.shvgroups.com/graphics/IMG_20260313_213907_279.png" alt="SHV Blog" style="display: block; width: 100%; border-radius: 8px; border: 1px solid #eaeaea; margin-bottom: 16px;" />
                <div style="text-align: center;">
                  <h4 style="margin: 0 0 8px 0; font-size: 16px; color: #171717;">The End of Brute Force AI</h4>
                  <p style="margin: 0; font-size: 14px; color: #525252;">Read our latest perspectives on the future of inductive reasoning.</p>
                </div>
              </a>

            </div>

            <div style="background-color: #fafafa; padding: 32px 40px; border-top: 1px solid #eaeaea; text-align: center;">
              <p style="font-size: 12px; font-weight: 600; color: #171717; margin: 0 0 8px 0; letter-spacing: 0.1em; text-transform: uppercase;">
                SHV Groups Pvt Ltd.
              </p>
              <p style="font-size: 12px; color: #888; line-height: 1.5; margin: 0;">
                You are receiving this transmission because you initialized an account on the SHV Network.<br>
                To manage your terminal access, visit your <a href="https://shvgroups.com/dashboard" style="color: #171717; text-decoration: underline;">dashboard settings</a>.
              </p>
            </div>

          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: '"SHV Groups" <contact@shvgroups.com>',
      to: email,
      subject: "Welcome to the SHV Groups.",
      html: emailTemplate,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Welcome Email Error:", error);
    return NextResponse.json({ error: "Failed to send welcome email" }, { status: 500 });
  }
}