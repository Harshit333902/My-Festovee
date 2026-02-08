import { resend } from "./resend";
import ResetPasswordEmail from "@/components/emails/ResetPasswordEmail";

const RESEND_OWNER_EMAIL = "kartikverma88273@gmail.com";

export async function sendResetPasswordEmail(email, resetUrl) {
  if (email !== RESEND_OWNER_EMAIL) {
    console.log("[DEV MODE] Password reset email suppressed for:", email);
    return;
  }

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: RESEND_OWNER_EMAIL,
    subject: "Reset your Festovee password",
    react: <ResetPasswordEmail resetUrl={resetUrl} />,
  });
}
