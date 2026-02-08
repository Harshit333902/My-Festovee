import * as React from "react";
import { EmailHeader } from "./EmailHeader";
import { EmailFooter } from "./EmailFooter";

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
        padding: "24px",
        fontFamily:
          "Inter, Poppins, system-ui, -apple-system, BlinkMacSystemFont",
        color: "#334155",
      }}
      className="email-bg"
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
        className="card-bg border-soft"
      >
        <EmailHeader />

        {/* Body */}
        <div
          style={{
            padding: "24px",
          }}
          className="text-main"
        >
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {title}
          </h2>

          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Name:</strong> {name}
          </p>

          <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
            <strong>Email:</strong> {email}
          </p>

          <div
            style={{
              marginTop: "14px",
              padding: "14px",
              backgroundColor: "#f9fafb",
              border: "1px solid #ffedd5",
              borderRadius: "10px",
              fontSize: "14px",
              lineHeight: "1.6",
            }}
            className="border-soft"
          >
            {message}
          </div>

          {/* CTA */}
          <div style={{ marginTop: "20px" }}>
            <a
              href={`mailto:${email}`}
              style={{
                display: "inline-block",
                backgroundColor: "#ea8813",
                color: "#ffffff",
                textDecoration: "none",
                padding: "12px 18px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Reply to Customer
            </a>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
}
