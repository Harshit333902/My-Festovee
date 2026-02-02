"use client";

import React from "react";

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-100 to-slate-50 text-slate-800 px-4 py-12 font-[Inter,Poppins,system-ui]">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 md:px-10 py-8 border-b border-slate-200 bg-slate-50">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 text-center">
            Terms & Conditions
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
            Welcome to <strong>Festovee Private Limited</strong> (“Festovee”,
            “we,” “our,” or “us”). These Terms & Conditions (“Terms”) govern
            your access to and use of our website{" "}
            <strong>www.festovee.com</strong> and any related services,
            applications, or platforms (collectively, the “Services”).
          </p>

          <p className="leading-relaxed text-slate-700">
            By accessing or using our Website, registering as a buyer or seller,
            or engaging in transactions on Festovee, you confirm that you have
            read, understood, and agreed to be bound by these Terms and our
            Privacy Policy.
          </p>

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

          <Section title="2. Eligibility">
            <p>
              Users must be at least 18 years old and legally capable of
              entering into binding contracts. Businesses must be represented by
              authorized personnel. Festovee may request KYC or business
              verification documents.
            </p>
          </Section>

          <Section title="3. Account Responsibilities">
            <p>
              You are responsible for maintaining the confidentiality of your
              login credentials and for all activities conducted under your
              account. Notify Festovee immediately of any unauthorized use.
            </p>
          </Section>

          <Section title="4. Platform Role">
            <p>
              Festovee is a B2B marketplace platform. It does not manufacture,
              store, or own listed products. Transactions and liabilities are
              strictly between buyers and suppliers.
            </p>
          </Section>

          <Section title="5. User Obligations">
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate, lawful, and up-to-date information.</li>
              <li>Comply with all applicable laws and regulations.</li>
              <li>Avoid fraudulent, abusive, or misleading behavior.</li>
              <li>Do not disrupt or misuse platform infrastructure.</li>
            </ul>
          </Section>

          <Section title="6. Listings & Transactions">
            <p>
              Sellers are responsible for listing accuracy, pricing, compliance,
              and fulfillment. Buyers must review all details carefully before
              placing orders.
            </p>
          </Section>

          <Section title="7. Payments & Fees">
            <p>
              Festovee may charge service fees or commissions. All payments are
              final unless explicitly stated otherwise in writing.
            </p>
          </Section>

          <Section title="8. Shipping & Logistics">
            <p>
              Festovee may assist through third-party logistics partners but
              does not guarantee delivery timelines or assume liability for
              shipping issues.
            </p>
          </Section>

          <Section title="9. Intellectual Property">
            <p>
              All platform content, branding, and software belong to Festovee.
              Sellers retain ownership of their assets while granting Festovee a
              license to display them.
            </p>
          </Section>

          <Section title="10. Prohibited Activities">
            <ul className="list-disc pl-6 space-y-2">
              <li>Illegal or restricted goods.</li>
              <li>Counterfeit or infringing products.</li>
              <li>Fee circumvention.</li>
              <li>Manipulating reviews or ratings.</li>
            </ul>
          </Section>

          <Section title="11. Data Privacy">
            <p>
              Your personal data is handled in accordance with our Privacy
              Policy.
            </p>
          </Section>

          <Section title="12. Limitation of Liability">
            <p>
              Festovee shall not be liable for indirect or consequential
              damages. Maximum liability shall not exceed fees paid in the last
              three months.
            </p>
          </Section>

          <Section title="13. Governing Law">
            <p>
              These Terms are governed by the laws of India. Jurisdiction lies
              exclusively with courts in Dehradun, Uttarakhand.
            </p>
          </Section>

          <Section title="14. Contact Information">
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
