"use client";

import React from "react";

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-[Inter,Poppins,system-ui] text-slate-700">
      <div className="max-w-5xl mx-auto px-5 py-12">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-semibold text-slate-900 mb-3">
            Help Center
          </h1>
          <p className="text-slate-600 max-w-2xl">
            Get assistance, learn how Festovee works, and find quick solutions
            to common issues.
          </p>
        </header>

        {/* Quick Help Cards */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          <HelpCard
            title="Getting Started"
            desc="New to Festovee? Learn how to create an account and begin."
          />
          <HelpCard
            title="Payments & Billing"
            desc="Understand payment methods, invoices, and refunds."
          />
          <HelpCard
            title="Orders & Tracking"
            desc="Track orders, manage deliveries, and resolve issues."
          />
          <HelpCard
            title="Account & Security"
            desc="Manage account details, passwords, and access."
          />
          <HelpCard
            title="For Sellers & Factories"
            desc="Guidance for listings, onboarding, and compliance."
          />
          <HelpCard
            title="Technical Support"
            desc="Report bugs, errors, or performance issues."
          />
        </section>

        {/* Help Sections */}
        <Section title="Popular Questions">
          <ul className="space-y-3 text-sm text-slate-600">
            <li>• How do I register my business on Festovee?</li>
            <li>• How are payments processed securely?</li>
            <li>• Can I track my orders in real time?</li>
            <li>• How do refunds work?</li>
            <li>• Who do I contact for technical issues?</li>
          </ul>
        </Section>

        <Section title="Support Channels">
          <div className="grid sm:grid-cols-2 gap-6 text-sm">
            <SupportItem
              title="Email Support"
              value="festovee.in@gmail.com"
              note="Response within 24–48 hours"
            />
            <SupportItem
              title="Phone Support"
              value="+91 74044 52903"
              note="Business hours only"
            />
          </div>
        </Section>

        <Section title="Self-Service Resources">
          <p className="text-sm text-slate-600 mb-3">
            Prefer solving things yourself? Explore our policy and information
            pages:
          </p>
          <ul className="list-disc ml-6 space-y-2 text-sm text-slate-600">
            <li>FAQ</li>
            <li>Terms & Conditions</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>Safe & Easy Payments</li>
          </ul>
        </Section>

        <Section title="Need More Help?">
          <p className="text-sm text-slate-600">
            If you couldn’t find what you’re looking for, reach out to our
            support team. We’re here to help your business move forward.
          </p>
        </Section>

        {/* Footer Note */}
        <footer className="mt-14 pt-6 border-t border-slate-200 text-sm text-slate-500">
          © {new Date().getFullYear()} Festovee Help Center — Support built for
          growing businesses.
        </footer>
      </div>
    </main>
  );
}

/* ---------------- Components ---------------- */

function HelpCard({ title, desc }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
      <h3 className="font-medium text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">{title}</h2>
      {children}
    </section>
  );
}

function SupportItem({ title, value, note }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <div className="font-medium text-slate-900">{title}</div>
      <div className="mt-1 text-slate-700">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{note}</div>
    </div>
  );
}
