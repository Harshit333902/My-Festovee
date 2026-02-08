import * as React from "react";

export function EmailHeader() {
  return (
    <>
      {/* Dark mode styles */}
      <style>
        {`
          @media (prefers-color-scheme: dark) {
            .email-bg { background-color: #0b1220 !important; }
            .card-bg { background-color: #0f172a !important; }
            .text-main { color: #e5e7eb !important; }
            .border-soft { border-color: #1e293b !important; }

            .logo-light { display: none !important; }
            .logo-dark { display: block !important; }
          }
        `}
      </style>

      {/* OUTER TABLE */}
      <table
        width="100%"
        cellPadding="0"
        cellSpacing="0"
        style={{
          borderBottom: "1px solid #ffedd5",
        }}
        className="border-soft"
      >
        <tbody>
          <tr>
            {/* PADDING WRAPPER */}
            <td style={{ padding: "20px" }}>
              {/* LOGO ONLY */}
              <img
                src="https://res.cloudinary.com/dbnvbi1th/image/upload/v1770544107/logo1_ncrfli.png"
                alt="Festovee"
                height="36"
                style={{ display: "block" }}
                className="logo-light"
              />

              <img
                src="https://res.cloudinary.com/dbnvbi1th/image/upload/v1770544106/logoDark1_qiwbnd.png"
                alt="Festovee"
                height="36"
                style={{ display: "none" }}
                className="logo-dark"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
