"use client";

import React from "react";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-[Inter,Poppins,system-ui] text-slate-700">
      <div className="max-w-4xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-semibold text-slate-900 mb-4">
          Frequently Asked Questions
        </h1>

        <p className="text-slate-600 mb-10">
          Find quick answers to common questions about Festovee, our platform,
          services, and policies.
        </p>

        <FAQItem
          question="What is Festovee?"
          answer="Festovee is a B2B platform connecting manufacturers, exporters, shopkeepers, and white-label businesses with digital tools to scale their operations."
        />

        <FAQItem
          question="Who can use Festovee?"
          answer="Festovee is designed for businesses including factories, suppliers, exporters, distributors, and shopkeepers. Individuals must be authorized representatives."
        />

        <FAQItem
          question="Is Festovee free to use?"
          answer="Some features are free, while certain services, plans, or commissions may apply depending on usage."
        />

        <FAQItem
          question="How do payments work?"
          answer="Payments are processed through secure and verified gateways. Details are shared transparently before confirmation."
        />

        <FAQItem
          question="Does Festovee handle shipping?"
          answer="Festovee may assist through partners, but logistics responsibility may vary depending on agreements between buyers and sellers."
        />

        <FAQItem
          question="How can I contact support?"
          answer="You can reach us at festovee.in@gmail.com. Our team usually responds within 24–48 hours."
        />
      </div>
    </main>
  );
}

function FAQItem({ question, answer }) {
  return (
    <div className="mb-6 border-b border-slate-200 pb-4">
      <h3 className="font-medium text-slate-900">{question}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{answer}</p>
    </div>
  );
}
