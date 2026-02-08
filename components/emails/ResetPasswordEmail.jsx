export default function ResetPasswordEmail({ resetUrl }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      <h2>Password reset request</h2>

      <p>You requested to reset your password. Click the button below:</p>

      <p>
        <a
          href={resetUrl}
          style={{
            display: "inline-block",
            padding: "10px 16px",
            backgroundColor: "#ea580c",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "6px",
          }}
        >
          Reset Password
        </a>
      </p>

      <p>This link expires in 15 minutes.</p>

      <p>If you didn’t request this, you can safely ignore this email.</p>

      <hr />

      <p style={{ fontSize: "12px", color: "#666" }}>Festovee Security Team</p>
    </div>
  );
}
