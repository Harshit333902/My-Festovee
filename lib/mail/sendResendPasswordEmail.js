import { resend } from "./resend";
import ResetPasswordEmail from "@/components/emails/ResetPasswordEmail";

export async function sendResetPasswordEmail(email, resetUrl) {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: process.env.SUPPORT_EMAIL,
    subject: "Reset your password",
    react: <ResetPasswordEmail resetUrl={resetUrl} />,
  });
}
