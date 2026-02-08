import * as React from "react";

export function EmailFooter() {
  return (
    <div
      style={{
        padding: "18px",
        borderTop: "1px solid #ffedd5",
        fontSize: "12px",
        textAlign: "center",
        backgroundColor: "#fafafa",
      }}
      className="border-soft text-main"
    >
      © {new Date().getFullYear()} Festovee · Support built for growing businesses
    </div>
  );
}
