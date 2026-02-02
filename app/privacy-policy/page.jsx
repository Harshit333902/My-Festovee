"use client";

import React from "react";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-100 to-slate-50 text-slate-800 px-4 py-12 font-[Inter,Poppins,system-ui]">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 md:px-10 py-8 border-b border-slate-200 bg-slate-50">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 text-center">
            Privacy Policy
          </h1>

          <div className="mt-4 text-sm text-slate-500 text-center space-y-1">
            <p>
              <strong>Effective Date:</strong> Nov 15, 2025
            </p>
            <p>
              <strong>Last Updated:</strong> Nov 14, 2035
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 md:px-10 py-10 space-y-6">
          <p className="leading-relaxed text-slate-700">
            <strong>Festovee Private Limited</strong> (“Festovee,” “we,” “our,”
            or “us”) respects your privacy and is committed to protecting the
            personal information you share with us. This Privacy Policy explains
            how we collect, use, disclose, and safeguard your information when
            you visit <strong>www.festovee.com</strong> and use our services.
          </p>

          <Section title="1. Information We Collect">
            <p>We may collect the following categories of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Personal Information:</strong> Name, business details,
                contact information, login credentials, and verification
                documents provided during registration.
              </li>
              <li>
                <strong>Business & Transaction Data:</strong> Product listings,
                orders, payments, invoices, shipping, and communication records.
              </li>
              <li>
                <strong>Automatically Collected Data:</strong> IP address,
                browser type, device details, usage analytics, cookies, and
                location data (if enabled).
              </li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <ul className="list-disc pl-6 space-y-2">
              <li>Operate and improve our platform</li>
              <li>Onboard buyers and suppliers</li>
              <li>Process transactions and payments</li>
              <li>Provide customer support</li>
              <li>
                Send service updates and marketing communications (with consent)
              </li>
              <li>Enhance platform security and compliance</li>
              <li>Meet legal and regulatory obligations</li>
            </ul>
          </Section>

          <Section title="3. Sharing & Disclosure">
            <p>
              We do not sell your personal information. Data may be shared with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Trusted third-party service providers (hosting, payments,
                analytics)
              </li>
              <li>Legal or regulatory authorities when required</li>
              <li>
                Entities involved in mergers, acquisitions, or restructuring
              </li>
            </ul>
          </Section>

          <Section title="4. Cookies & Tracking Technologies">
            <p>
              We use cookies and similar technologies to improve user
              experience, analyze traffic, and enhance security. Disabling
              cookies may affect certain features.
            </p>
          </Section>

          <Section title="5. Data Retention">
            <p>
              We retain personal information only as long as necessary for
              business operations, legal compliance, or dispute resolution. Data
              is securely deleted or anonymized when no longer required.
            </p>
          </Section>

          <Section title="6. Data Security">
            <p>
              We implement industry-standard technical and organizational
              safeguards to protect your data. However, no system can guarantee
              absolute security.
            </p>
          </Section>

          <Section title="7. Your Privacy Rights">
            <p>
              Depending on applicable laws, you may request access, correction,
              deletion, restriction, or portability of your personal data by
              contacting <strong>privacy@festovee.com</strong>.
            </p>
          </Section>

          <Section title="8. Third-Party Links">
            <p>
              Our platform may contain links to third-party websites. Festovee
              is not responsible for their privacy practices. Review their
              policies before sharing personal information.
            </p>
          </Section>

          <Section title="9. Children’s Privacy">
            <p>
              Festovee does not knowingly collect personal data from individuals
              under the age of 18. If such data is discovered, it will be
              promptly deleted.
            </p>
          </Section>

          <Section title="10. International Data Transfers">
            <p>
              Your information may be stored or processed outside India. By
              using our services, you consent to such transfers in compliance
              with applicable laws.
            </p>
          </Section>

          <Section title="11. Policy Updates">
            <p>
              We may revise this Privacy Policy periodically. Updates will be
              posted on this page with a revised “Last Updated” date.
            </p>
          </Section>

          <Section title="12. Contact Information">
            <p>
              <strong>Email:</strong> festovee.in@gmail.com
            </p>
            <p>
              <strong>Website:</strong> www.festovee.com
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}

/* ---------- Reusable Section ---------- */

function Section({ title, children }) {
  return (
    <section className="pt-6 border-t border-slate-200">
      <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-3">
        {title}
      </h2>
      <div className="text-slate-700 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
