import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, details } = body;

    // 1. Server-side Input Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!details || typeof details !== "string" || details.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: "Tell us a little about your project." },
        { status: 400 }
      );
    }

    // Input bounds check
    if (name.length > 100 || email.length > 150 || details.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Input exceeds maximum allowed character length." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDetails = details.trim();

    // 2. Read Server Environment Variables
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
    const smtpUser = process.env.SMTP_USER || "webzio.info@gmail.com";
    const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "";
    const recipientEmail = process.env.CONTACT_EMAIL || process.env.CONTACT_RECIPIENT_EMAIL || "webzio.info@gmail.com";

    // 3. Strict Check: If SMTP Password is missing, fail immediately with HTTP 500
    if (!smtpPass) {
      console.error("[SMTP CONFIGURATION ERROR] SMTP_PASS / SMTP_PASSWORD is not set in environment variables (.env.local). Cannot perform mail delivery.");
      return NextResponse.json(
        { success: false, message: "Unable to send your message. Server email delivery is not configured." },
        { status: 500 }
      );
    }

    // 4. Create Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // 5. Verify Server-Side Connection & Credentials
    try {
      await transporter.verify();
    } catch (verifyErr) {
      console.error("[SMTP VERIFY ERROR] Failed to connect/authenticate with SMTP server:", verifyErr);
      return NextResponse.json(
        { success: false, message: "Unable to send your message. SMTP authentication failed." },
        { status: 500 }
      );
    }

    // 6. Construct Email Message
    const mailOptions = {
      from: `"Webzio Website" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: cleanEmail,
      subject: "New Website Inquiry — Webzio",
      text: `NEW WEBSITE INQUIRY\n\nName:\n${cleanName}\n\nEmail:\n${cleanEmail}\n\nProject Details:\n${cleanDetails}\n\n--------------------------------\nSubmitted from: Webzio Contact Page`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2D151F; line-height: 1.6;">
          <h2 style="color: #C0714A; border-bottom: 2px solid #2D151F; padding-bottom: 10px;">NEW WEBSITE INQUIRY</h2>
          <p style="margin: 12px 0;"><strong>Name:</strong> ${cleanName}</p>
          <p style="margin: 12px 0;"><strong>Email:</strong> <a href="mailto:${cleanEmail}" style="color: #C0714A;">${cleanEmail}</a></p>
          <div style="margin-top: 20px; padding: 20px; background-color: #F4F3DC; border-radius: 12px; border: 1px solid rgba(45,21,31,0.1);">
            <p style="margin-top: 0; font-weight: bold; color: #C0714A; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Project Details:</p>
            <p style="white-space: pre-wrap; margin-bottom: 0; color: #2D151F;">${cleanDetails}</p>
          </div>
          <hr style="margin-top: 30px; border: 0; border-top: 1px solid rgba(45,21,31,0.1);" />
          <p style="font-size: 11px; color: #888;">Submitted from Webzio Contact Page</p>
        </div>
      `,
    };

    // 7. Perform Actual Email Send Operation
    const sendResult = await transporter.sendMail(mailOptions);

    if (!sendResult || !sendResult.messageId) {
      console.error("[SMTP SEND ERROR] sendMail did not return a valid messageId:", sendResult);
      return NextResponse.json(
        { success: false, message: "Unable to send your message." },
        { status: 500 }
      );
    }

    console.log(`[SMTP SUCCESS] Email delivered successfully to ${recipientEmail}. Message ID: ${sendResult.messageId}`);

    // 8. ONLY return success: true after confirmed delivery
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[SMTP UNCAUGHT ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Unable to send your message." },
      { status: 500 }
    );
  }
}
