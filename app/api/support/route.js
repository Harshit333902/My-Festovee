export const runtime = "nodejs";

import { Resend } from "resend";
import { EmailTemplate } from "@/components/emails/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: process.env.SUPPORT_EMAIL,
      reply_to: email,
      subject: subject || "New Help Center Message",
      react: <EmailTemplate name={name} email={email} message={message} />,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Support email error:", error);
    return Response.json(
      { error: error.message || "Failed to send email" },
      { status: 500 },
    );
  }
}
