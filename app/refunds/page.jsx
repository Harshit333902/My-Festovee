"use client";

import React from "react";

export default function RefundsPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-[Inter,Poppins,system-ui] text-slate-700">
      <div className="max-w-4xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-semibold text-slate-900 mb-4">
          Refund Policy
        </h1>

        <p className="text-muted-foreground mb-8">
          This policy outlines how refunds are handled on Festovee.
        </p>

        <Section title="Eligibility for Refunds">
          Refunds may be considered in cases of incorrect charges, duplicate
          payments, or services not delivered as promised.
        </Section>

        <Section title="Non-Refundable Cases">
          Refunds are not applicable once services have been initiated or if
          delays occur due to external factors beyond Festovee’s control.
        </Section>

        <Section title="Refund Process">
          To request a refund, email <strong>festovee.in@gmail.com</strong> with
          payment proof and a brief explanation.
        </Section>

        <Section title="Processing Time">
          Approved refunds are generally processed within 7–14 working days
          using the original payment method.
        </Section>

        <Section title="Policy Changes">
          Festovee reserves the right to update this policy at any time.
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
    </section>
  );
}
