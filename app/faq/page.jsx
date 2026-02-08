"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-background text-slate-700 dark:text-foreground">
      <div className="max-w-4xl mx-auto px-5 py-12">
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
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-foreground mb-4">
          Frequently Asked Questions
        </h1>

        <p className="text-muted-foreground mb-10">
          Find quick answers to common questions about Festovee, our platform,
          services, and policies.
        </p>

        <Accordion type="single" collapsible className="space-y-3">
          <FAQItem
            value="item-1"
            question="What is Festovee?"
            answer="Festovee is a B2B platform connecting manufacturers, exporters, shopkeepers, and white-label businesses with digital tools to scale their operations."
          />

          <FAQItem
            value="item-2"
            question="Who can use Festovee?"
            answer="Festovee is designed for businesses including factories, suppliers, exporters, distributors, and shopkeepers. Individuals must be authorized representatives."
          />

          <FAQItem
            value="item-3"
            question="Is Festovee free to use?"
            answer="Some features are free, while certain services, plans, or commissions may apply depending on usage."
          />

          <FAQItem
            value="item-4"
            question="How do payments work?"
            answer="Payments are processed through secure and verified gateways. Details are shared transparently before confirmation."
          />

          <FAQItem
            value="item-5"
            question="Does Festovee handle shipping?"
            answer="Festovee may assist through partners, but logistics responsibility may vary depending on agreements between buyers and sellers."
          />

          <FAQItem
            value="item-6"
            question="How can I contact support?"
            answer="You can reach us at festovee.in@gmail.com. Our team usually responds within 24–48 hours."
          />
        </Accordion>
      </div>
    </main>
  );
}

/* ---------------- Accordion Item ---------------- */

function FAQItem({ value, question, answer }) {
  return (
    <AccordionItem
      value={value}
      className="
        rounded-xl border border-slate-200
        bg-background
        px-4
        shadow-sm
        dark:border-border/60
        dark:shadow-none
      "
    >
      <AccordionTrigger
        className="
          text-left font-medium text-slate-900
          hover:no-underline
          dark:text-foreground
        "
      >
        {question}
      </AccordionTrigger>

      <AccordionContent
        className="
          text-sm leading-relaxed
          text-muted-foreground
          pb-4
        "
      >
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
