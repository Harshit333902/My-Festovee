"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function SafePaymentsPolicy() {
  return (
    <main
      className="
        min-h-screen
        bg-linear-to-b from-slate-100 to-slate-50
        dark:from-transparent dark:to-transparent dark:bg-background
        px-4 py-12
        text-slate-800 dark:text-foreground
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
          <h1 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-foreground">
            Safe & Easy Payments Policy
          </h1>
          <p className="mt-3 text-sm text-center text-slate-500 dark:text-muted-foreground">
            Festovee Private Limited
          </p>
        </div>

        {/* Content */}
        <div className="px-6 md:px-10 py-10 space-y-6">
          <Section title="1. Secure Payment Infrastructure">
            <List
              items={[
                "SSL encryption for secure data transmission",
                "PCI-DSS compliant payment gateways",
                "Secure servers with multi-layer authentication",
                "Fraud detection and real-time transaction monitoring",
              ]}
            />
            <p>
              Your financial information is never shared with unauthorized third
              parties and is processed only through trusted systems.
            </p>
          </Section>

          <Section title="2. Multiple Easy Payment Options">
            <p>Festovee supports a variety of convenient payment methods:</p>
            <List
              items={[
                "UPI",
                "Debit & Credit Cards",
                "Net Banking",
                "Bank Transfers",
                "Wallet-based Payments",
              ]}
            />
            <p>
              All payment methods are routed through verified and secure payment
              partners.
            </p>
          </Section>

          <Section title="3. Transparent Charges — No Hidden Fees">
            <p>We ensure complete clarity in all financial transactions:</p>
            <List
              items={[
                "Clearly displayed plan pricing and commissions",
                "Applicable taxes shown upfront",
                "No hidden deductions or surprise charges",
              ]}
            />
          </Section>

          <Section title="4. Instant Payment Confirmation">
            <List
              items={[
                "Immediate email or SMS confirmation",
                "Downloadable invoice or receipt",
                "Automatic dashboard updates where applicable",
              ]}
            />
          </Section>

          <Section title="5. Buyer & Seller Payment Protection">
            <p className="font-semibold">For Manufacturers & Sellers:</p>
            <List
              items={[
                "Payments released only after verification milestones",
                "Clear visibility of commissions and deductions",
              ]}
            />

            <p className="font-semibold mt-4">For Buyers:</p>
            <List
              items={[
                "Secure checkout flow",
                "Transparent billing and invoices",
                "Structured dispute resolution support",
              ]}
            />
          </Section>

          <Section title="6. Refunds & Cancellations">
            <p>
              Eligible refunds, including duplicate payments or billing errors,
              are handled strictly under Festovee’s official Money-Back Policy.
            </p>
            <p>
              Refunds are always credited back to the original payment method
              used during checkout.
            </p>
          </Section>

          <Section title="7. Zero-Compromise on Security">
            <p>
              Festovee continuously upgrades its payment systems to comply with
              global security standards.
            </p>
            <p>
              Sensitive information such as CVV, OTP, or PIN is never stored on
              our servers.
            </p>
          </Section>

          <Section title="8. Customer Support for Payments">
            <p>
              For any payment-related assistance, our support team is available.
            </p>
            <p>
              <strong>Email:</strong> support@festovee.com
            </p>
            <p>
              <strong>Response Time:</strong> Within 24–48 business hours
            </p>
          </Section>

          <Section title="9. Policy Updates">
            <p>
              Festovee reserves the right to update this Safe & Easy Payments
              Policy at any time. Changes will be reflected on this page with an
              updated effective date.
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}

/* ---------- Reusable Components ---------- */

function Section({ title, children }) {
  return (
    <section className="pt-6 border-t border-slate-200 dark:border-border/60">
      <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-foreground mb-3">
        {title}
      </h2>
      <div className="space-y-2 leading-relaxed text-slate-700 dark:text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-muted-foreground">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
