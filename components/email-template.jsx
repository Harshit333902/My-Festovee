import * as React from "react";

export function EmailTemplate({
  title = "New Support Request",
  name,
  email,
  message,
}) {
  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        padding: "32px",
        fontFamily:
          "Inter, Poppins, system-ui, -apple-system, BlinkMacSystemFont",
        color: "#334155",
      }}
    >
      {/* Card */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          border: "1px solid #ffedd5",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px",
            borderBottom: "1px solid #ffedd5",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          {/* Logo */}
          <img
            src="https://res.cloudinary.com/dh9j3przi/image/upload/v1770146438/logo_akkppu.png"
            alt="Festovee"
            width="36"
            height="36"
            style={{ display: "block" }}
          />

          {/* Brand Text */}
          <div style={{ fontSize: "28px", fontWeight: 600 }}>
            <span style={{ color: "#ea8813ff" }}>Fes</span>
            <span style={{ color: "#334155" }}>tovee</span>
            <span style={{ color: "#ea8813ff" }}>.</span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "28px" }}>
          <h2
            style={{
              margin: "0 0 16px",
              fontSize: "20px",
              fontWeight: 600,
              color: "#0f172a",
            }}
          >
            {title}
          </h2>

          <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
            <strong>Name:</strong> {name}
          </p>

          <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
            <strong>Email:</strong> {email}
          </p>

          <div
            style={{
              marginTop: "16px",
              padding: "16px",
              backgroundColor: "#F9FAFB",
              border: "1px solid #ffedd5",
              borderRadius: "10px",
              fontSize: "14px",
              lineHeight: "1.6",
              color: "#475569",
            }}
          >
            {message}
          </div>

          {/* CTA */}
          <div style={{ marginTop: "24px" }}>
            <a
              href={`mailto:${email}`}
              style={{
                display: "inline-block",
                backgroundColor: "#ea8813ff",
                color: "#ffffff",
                textDecoration: "none",
                padding: "12px 20px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Reply to Customer
            </a>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "20px",
            borderTop: "1px solid #ffedd5",
            fontSize: "12px",
            color: "#64748b",
            textAlign: "center",
            backgroundColor: "#fafafa",
          }}
        >
          © {new Date().getFullYear()} Festovee · Support built for growing
          businesses
        </div>
      </div>
    </div>
  );
}
