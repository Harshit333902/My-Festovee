"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function MoneyBackPolicy() {
  return (
    <main
      className="
        min-h-screen
        bg-linear-to-b from-slate-100 to-slate-50
        dark:from-transparent dark:to-transparent dark:bg-background
        text-slate-800 dark:text-foreground
        px-4 py-12
      "
    >
      <Link
        href="/"
        className="
      inline-flex items-center gap-2 mb-6
      text-sm font-medium text-muted-foreground
      hover:text-[#ea8813ff]
      transition
    "
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
      <div
        className="
          max-w-5xl mx-auto
          bg-background
          rounded-2xl
          shadow-md dark:shadow-none
          border border-slate-200 dark:border-border/60
          overflow-hidden
        "
      >
        {/* Header */}
        <div
          className="
            px-6 md:px-10 py-8
            border-b border-slate-200 dark:border-border/60
            bg-slate-50 dark:bg-card
          "
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-foreground text-center">
            Money-Back Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-muted-foreground text-center">
            Festovee Private Limited
          </p>
        </div>

        {/* Content */}
        <div className="px-6 md:px-10 py-10 space-y-6">
          <Section title="1. Eligibility for Money-Back">
            <p>
              Clients may be eligible for a refund under the following
              circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Service Not Provided:</strong> If Festovee is unable to
                deliver the agreed service.
              </li>
              <li>
                <strong>Service Delay:</strong> If onboarding or execution does
                not begin within a reasonable timeframe without valid updates.
              </li>
              <li>
                <strong>Incorrect Charges:</strong> If billing errors occur due
                to internal processing issues.
              </li>
              <li>
                <strong>Duplicate Payments:</strong> Verified duplicate
                transactions.
              </li>
            </ul>
          </Section>

          <Section title="2. Non-Refundable Conditions">
            <ul className="list-disc pl-6 space-y-2">
              <li>Cancellation after onboarding or execution has begun.</li>
              <li>
                Submission of incorrect, incomplete, or misleading documents.
              </li>
              <li>
                Delays caused by customs, government authorities, or force
                majeure events.
              </li>
              <li>
                Violation of Festovee terms, policies, or fraudulent activity.
              </li>
              <li>
                Fees already utilized for marketing, listings, or third-party
                services.
              </li>
            </ul>
          </Section>

          <Section title="3. Refund Request Process">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Email your request to <strong>support@festovee.com</strong>
              </li>
              <li>
                Subject line:{" "}
                <em>Refund Request – [Registered Company Name]</em>
              </li>
              <li>
                Include company name, registered mobile number, payment proof,
                and reason for refund.
              </li>
              <li>
                Requests are reviewed and acknowledged within 7 working days.
              </li>
            </ul>
          </Section>

          <Section title="4. Refund Timeline">
            <ul className="list-disc pl-6 space-y-2">
              <li>Approved refunds are processed within 7–14 working days.</li>
              <li>Refunds are credited to the original payment method used.</li>
            </ul>
          </Section>

          <Section title="5. Special Cases">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Partial refunds or service credits may apply if services were
                partially completed.
              </li>
              <li>
                Option to migrate to another Festovee service or category.
              </li>
              <li>
                Mutual resolution may be offered instead of a full refund where
                appropriate.
              </li>
            </ul>
          </Section>

          <Section title="6. Policy Updates">
            <p>
              Festovee reserves the right to modify this policy at any time.
              Updates will be reflected on this page with a revised effective
              date.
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
    <section className="pt-6 border-t border-slate-200 dark:border-border/60">
      <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-foreground mb-3">
        {title}
      </h2>
      <div className="text-slate-700 dark:text-muted-foreground leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}
