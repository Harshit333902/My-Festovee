"use client";

import React from "react";

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-slate-50 font-[Inter,Poppins,system-ui] text-slate-700">
      <div className="max-w-4xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-semibold text-slate-900 mb-4">
          Terms of Use
        </h1>

        <p className="text-sm text-slate-500 mb-8">
          Last updated: {new Date().getFullYear()}
        </p>

        <Section title="Acceptance of Terms">
          By accessing or using Festovee, you agree to comply with these Terms
          of Use and all applicable laws and regulations.
        </Section>

        <Section title="Use of Platform">
          You agree to use the platform only for lawful business purposes and
          not to engage in fraudulent, abusive, or harmful activities.
        </Section>

        <Section title="Account Responsibility">
          You are responsible for maintaining the confidentiality of your
          account credentials and for all activities under your account.
        </Section>

        <Section title="Intellectual Property">
          All content, branding, and software on Festovee are the property of
          Festovee or its licensors. Unauthorized use is prohibited.
        </Section>

        <Section title="Limitation of Liability">
          Festovee is not liable for indirect or consequential losses arising
          from the use of the platform.
        </Section>

        <Section title="Termination">
          We reserve the right to suspend or terminate access if these terms are
          violated.
        </Section>

        <Section title="Contact">
          For questions regarding these terms, contact us at{" "}
          <strong>festovee.in@gmail.com</strong>.
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
      <p className="text-sm text-slate-600 leading-relaxed">{children}</p>
    </section>
  );
}
