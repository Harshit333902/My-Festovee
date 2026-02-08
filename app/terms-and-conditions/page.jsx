"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TermsAndConditions() {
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
      <div className="max-w-5xl mx-auto">
        <Card className="border-slate-200 dark:border-border/60 shadow-md dark:shadow-none rounded-2xl">
          {/* Header */}
          <CardHeader className="dark:bg-card border-b border-slate-200 dark:border-border/60 text-center">
            <Link
              href="/"
              className="
      inline-flex items-center gap-2
      text-sm font-medium text-muted-foreground
      hover:text-[#ea8813ff]
      transition
    "
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <CardTitle className="text-3xl md:text-4xl font-bold text-[#363737] dark:text-foreground">
              Terms & Conditions
            </CardTitle>

            <div className="mt-4 text-sm text-slate-500 dark:text-muted-foreground space-y-1">
              <p>
                <strong>Effective Date:</strong> Nov 15, 2025
              </p>
              <p>
                <strong>Last Updated:</strong> Nov 14, 2035
              </p>
            </div>
          </CardHeader>

          {/* Content */}
          <CardContent className="px-6 md:px-10 py-10 space-y-6">
            <p className="leading-relaxed text-slate-700 dark:text-muted-foreground">
              Welcome to <strong>Festovee Private Limited</strong> (“Festovee”,
              “we,” “our,” or “us”). These Terms & Conditions (“Terms”) govern
              your access to and use of our website{" "}
              <strong>www.festovee.com</strong> and any related services,
              applications, or platforms (collectively, the “Services”).
            </p>

            <p className="leading-relaxed text-slate-700 dark:text-muted-foreground">
              By accessing or using our Website, registering as a buyer or
              seller, or engaging in transactions on Festovee, you confirm that
              you have read, understood, and agreed to be bound by these Terms
              and our Privacy Policy.
            </p>

            <Separator />

            <Section title="1. Definitions">
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>User:</strong> Any person or entity accessing the
                  Website.
                </li>
                <li>
                  <strong>Buyer:</strong> Any registered business purchasing
                  products.
                </li>
                <li>
                  <strong>Supplier / Factory:</strong> Any registered seller or
                  manufacturer.
                </li>
                <li>
                  <strong>Account:</strong> Your registered Festovee profile.
                </li>
              </ul>
            </Section>

            <Separator />

            <Section title="2. Eligibility">
              <p>
                Users must be at least 18 years old and legally capable of
                entering into binding contracts. Businesses must be represented
                by authorized personnel. Festovee may request KYC or business
                verification documents.
              </p>
            </Section>

            <Separator />

            <Section title="3. Account Responsibilities">
              <p>
                You are responsible for maintaining the confidentiality of your
                login credentials and for all activities conducted under your
                account. Notify Festovee immediately of any unauthorized use.
              </p>
            </Section>

            <Separator />

            <Section title="4. Platform Role">
              <p>
                Festovee is a B2B marketplace platform. It does not manufacture,
                store, or own listed products. Transactions and liabilities are
                strictly between buyers and suppliers.
              </p>
            </Section>

            <Separator />

            <Section title="5. User Obligations">
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate, lawful, and up-to-date information.</li>
                <li>Comply with all applicable laws and regulations.</li>
                <li>Avoid fraudulent, abusive, or misleading behavior.</li>
                <li>Do not disrupt or misuse platform infrastructure.</li>
              </ul>
            </Section>

            <Separator />

            <Section title="6. Listings & Transactions">
              <p>
                Sellers are responsible for listing accuracy, pricing,
                compliance, and fulfillment. Buyers must review all details
                carefully before placing orders.
              </p>
            </Section>

            <Separator />

            <Section title="7. Payments & Fees">
              <p>
                Festovee may charge service fees or commissions. All payments
                are final unless explicitly stated otherwise in writing.
              </p>
            </Section>

            <Separator />

            <Section title="8. Shipping & Logistics">
              <p>
                Festovee may assist through third-party logistics partners but
                does not guarantee delivery timelines or assume liability for
                shipping issues.
              </p>
            </Section>

            <Separator />

            <Section title="9. Intellectual Property">
              <p>
                All platform content, branding, and software belong to Festovee.
                Sellers retain ownership of their assets while granting Festovee
                a license to display them.
              </p>
            </Section>

            <Separator />

            <Section title="10. Prohibited Activities">
              <ul className="list-disc pl-6 space-y-2">
                <li>Illegal or restricted goods.</li>
                <li>Counterfeit or infringing products.</li>
                <li>Fee circumvention.</li>
                <li>Manipulating reviews or ratings.</li>
              </ul>
            </Section>

            <Separator />

            <Section title="11. Data Privacy">
              <p>
                Your personal data is handled in accordance with our Privacy
                Policy.
              </p>
            </Section>

            <Separator />

            <Section title="12. Limitation of Liability">
              <p>
                Festovee shall not be liable for indirect or consequential
                damages. Maximum liability shall not exceed fees paid in the
                last three months.
              </p>
            </Section>

            <Separator />

            <Section title="13. Governing Law">
              <p>
                These Terms are governed by the laws of India. Jurisdiction lies
                exclusively with courts in Dehradun, Uttarakhand.
              </p>
            </Section>

            <Separator />

            <Section title="14. Contact Information">
              <p>
                <strong>Email:</strong> festovee.in@gmail.com
              </p>
              <p>
                <strong>Website:</strong> www.festovee.com
              </p>
            </Section>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

/* ---------- Section ---------- */

function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-foreground mb-3">
        {title}
      </h2>
      <div className="text-slate-700 dark:text-muted-foreground leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}
