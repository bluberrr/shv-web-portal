// app/api/admin/broadcast/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import * as admin from "firebase-admin";

// 1. Initialize Firebase Admin (God Mode)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // Replace ensures Next.js reads the multiline key correctly from the .env file
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"), 
    }),
  });
}

export async function POST(request: Request) {
  try {
    const { subject, htmlMessage, adminKey } = await request.json();

    // 2. Security Check: Only allow requests with your secret key
    if (adminKey !== process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
    }

    // 3. GoDaddy Standard Webmail Configuration
    const transporter = nodemailer.createTransport({
      host: "smtpout.secureserver.net", 
      port: 465,                  
      secure: true,              
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_APP_PASSWORD, 
      }
    });

    // 4. Fetch EVERY real user from Firebase Authentication
    const listUsersResult = await admin.auth().listUsers(1000);
    const mailingList = listUsersResult.users
      .map((user) => user.email)
      .filter((email) => email !== undefined) as string[];

    if (mailingList.length === 0) {
      return NextResponse.json({ error: "No users found in the database." }, { status: 400 });
    }

    // 5. The Official SHV Groups HTML Email Wrapper
    const emailTemplate = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
        </head>
        <body style="background-color: #ffffff; padding: 40px 0; margin: 0;">
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; padding: 40px; border: 1px solid #eaeaea; border-radius: 8px;">
            
            <div style="border-bottom: 1px solid #eaeaea; padding-bottom: 20px; margin-bottom: 30px;">
              <h2 style="font-size: 14px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: #000; margin: 0;">
                SHV GROUPS
              </h2>
            </div>
            
            <h1 style="font-size: 24px; font-weight: 600; margin-bottom: 20px; letter-spacing: -0.02em; color: #171717;">
              ${subject}
            </h1>

            <div style="font-size: 16px; line-height: 1.6; color: #404040;">
              ${htmlMessage}
            </div>

            <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #eaeaea; font-size: 12px; color: #888; line-height: 1.5;">
              <strong>SHV Groups Pvt Ltd.</strong><br>
              You are receiving this transmission because you hold an active clearance tier in the SHV Network.<br>
              <a href="https://shvgroups.com/dashboard" style="color: #666; text-decoration: underline;">Manage your account access here</a>.
            </div>

          </div>
        </body>
      </html>
    `;

    // 6. Fire the broadcast loop
    let sentCount = 0;
    for (const userEmail of mailingList) {
      await transporter.sendMail({
        from: '"SHV Network" <contact@shvgroups.com>',
        to: userEmail,
        subject: subject,
        html: emailTemplate,
      });
      sentCount++;
    }

    return NextResponse.json({ success: true, message: `Successfully broadcasted to ${sentCount} live users.` });

  } catch (error) {
    console.error("Broadcast Error:", error);
    return NextResponse.json({ success: false, error: "System failure during broadcast." }, { status: 500 });
  }
}