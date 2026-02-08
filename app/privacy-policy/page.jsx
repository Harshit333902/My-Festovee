"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main
      className="
        min-h-screen
        bg-linear-to-b from-slate-100 to-slate-50
        dark:from-transparent dark:to-transparent dark:bg-background
        text-slate-800 dark:text-foreground
        px-4 py-12
        font-[Inter,Poppins,system-ui]
      "
    >
      <div className="max-w-5xl mx-auto">
        <Card className="rounded-2xl border-slate-200 dark:border-border/60 shadow-md dark:shadow-none">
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
              Privacy Policy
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
              <strong>Festovee Private Limited</strong> (“Festovee,” “we,”
              “our,” or “us”) respects your privacy and is committed to
              protecting the personal information you share with us. This
              Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit{" "}
              <strong>www.festovee.com</strong> and use our services.
            </p>

            <Separator />

            <Section title="1. Information We Collect">
              <p>We may collect the following categories of information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Personal Information:</strong> Name, business details,
                  contact information, login credentials, and verification
                  documents.
                </li>
                <li>
                  <strong>Business & Transaction Data:</strong> Listings,
                  orders, payments, invoices, shipping, and communication
                  records.
                </li>
                <li>
                  <strong>Automatically Collected Data:</strong> IP address,
                  browser type, device details, cookies, analytics, and location
                  data (if enabled).
                </li>
              </ul>
            </Section>

            <Separator />

            <Section title="2. How We Use Your Information">
              <ul className="list-disc pl-6 space-y-2">
                <li>Operate and improve our platform</li>
                <li>Onboard buyers and suppliers</li>
                <li>Process transactions and payments</li>
                <li>Provide customer support</li>
                <li>Send service updates and communications (with consent)</li>
                <li>Enhance security and compliance</li>
                <li>Meet legal and regulatory obligations</li>
              </ul>
            </Section>

            <Separator />

            <Section title="3. Sharing & Disclosure">
              <p>
                We do not sell your personal information. Data may be shared
                with:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Trusted service providers (hosting, payments, analytics)
                </li>
                <li>Legal or regulatory authorities when required</li>
                <li>Entities involved in mergers or restructuring</li>
              </ul>
            </Section>

            <Separator />

            <Section title="4. Cookies & Tracking Technologies">
              <p>
                We use cookies and similar technologies to enhance user
                experience, analyze traffic, and improve security.
              </p>
            </Section>

            <Separator />

            <Section title="5. Data Retention">
              <p>
                Personal data is retained only as long as necessary for business
                operations, compliance, or dispute resolution.
              </p>
            </Section>

            <Separator />

            <Section title="6. Data Security">
              <p>
                Industry-standard safeguards are used to protect your data.
                However, no system guarantees absolute security.
              </p>
            </Section>

            <Separator />

            <Section title="7. Your Privacy Rights">
              <p>
                You may request access, correction, deletion, or portability of
                your data by contacting <strong>privacy@festovee.com</strong>.
              </p>
            </Section>

            <Separator />

            <Section title="8. Third-Party Links">
              <p>
                Festovee is not responsible for privacy practices of external
                websites linked from our platform.
              </p>
            </Section>

            <Separator />

            <Section title="9. Children’s Privacy">
              <p>
                Festovee does not knowingly collect data from individuals under
                18 years of age.
              </p>
            </Section>

            <Separator />

            <Section title="10. International Data Transfers">
              <p>
                Data may be processed outside India in compliance with
                applicable laws.
              </p>
            </Section>

            <Separator />

            <Section title="11. Policy Updates">
              <p>
                Updates to this policy will be posted here with a revised “Last
                Updated” date.
              </p>
            </Section>

            <Separator />

            <Section title="12. Contact Information">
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
