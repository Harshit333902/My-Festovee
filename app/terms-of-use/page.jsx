"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-background text-slate-700 dark:text-foreground">
      <div className="max-w-4xl mx-auto px-5 py-12">
        <Card className="border-slate-200 dark:border-border/60 shadow-sm dark:shadow-none">
          <CardHeader>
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
            <CardTitle className="text-4xl font-semibold text-slate-900 dark:text-foreground">
              Terms of Use
            </CardTitle>
            <p className="text-sm text-slate-500 dark:text-muted-foreground">
              Last updated: {new Date().getFullYear()}
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            <Section title="Acceptance of Terms">
              By accessing or using Festovee, you agree to comply with these
              Terms of Use and all applicable laws and regulations.
            </Section>

            <Separator />

            <Section title="Use of Platform">
              You agree to use the platform only for lawful business purposes
              and not to engage in fraudulent, abusive, or harmful activities.
            </Section>

            <Separator />

            <Section title="Account Responsibility">
              You are responsible for maintaining the confidentiality of your
              account credentials and for all activities under your account.
            </Section>

            <Separator />

            <Section title="Intellectual Property">
              All content, branding, and software on Festovee are the property
              of Festovee or its licensors. Unauthorized use is prohibited.
            </Section>

            <Separator />

            <Section title="Limitation of Liability">
              Festovee is not liable for indirect or consequential losses
              arising from the use of the platform.
            </Section>

            <Separator />

            <Section title="Termination">
              We reserve the right to suspend or terminate access if these terms
              are violated.
            </Section>

            <Separator />

            <Section title="Contact">
              For questions regarding these terms, contact us at{" "}
              <strong>festovee.in@gmail.com</strong>.
            </Section>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

/* ---------------- Section ---------------- */

function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-foreground mb-2">
        {title}
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {children}
      </p>
    </section>
  );
}
