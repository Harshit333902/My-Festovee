"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutPage() {
  const year = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-background text-slate-800 dark:text-foreground">
      <div className="max-w-6xl mx-auto px-5 py-12">
        {/* ---------------- Hero ---------------- */}
        <section className="max-w-3xl">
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-foreground">
            About Festovee
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Festovee is building the digital backbone for India’s traditional
            businesses — connecting factories, shopkeepers, white-labelers, and
            exporters on a single, trusted platform.
          </p>
        </section>

        {/* ---------------- Mission & Vision ---------------- */}
        <section className="grid md:grid-cols-2 gap-6 mt-12">
          <InfoCard title="Our Mission">
            <p>
              To empower unorganized and traditional businesses with modern
              digital tools that simplify discovery, procurement, and
              collaboration.
            </p>
            <ul className="mt-3 space-y-1">
              <li>• Simplify sourcing and trade</li>
              <li>• Enable factories to scale digitally</li>
              <li>• Support exporters and white-label brands</li>
            </ul>
          </InfoCard>

          <InfoCard title="Our Vision">
            <p>
              To become a global platform where traditional industries grow,
              trade, and thrive without losing their cultural identity.
            </p>
            <ul className="mt-3 space-y-1">
              <li>• Build trusted digital trade corridors</li>
              <li>• Preserve craftsmanship through technology</li>
            </ul>
          </InfoCard>
        </section>

        {/* ---------------- Impact ---------------- */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-foreground mb-6">
            Our Growing Impact
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            <Stat value="15,000+" label="Shopkeepers" />
            <Stat value="2,000+" label="Factories" />
            <Stat value="350+" label="Export Partners" />
          </div>

          <p className="text-sm text-slate-500 dark:text-muted-foreground mt-4">
            * Early-stage metrics shown for representation purposes.
          </p>
        </section>

        {/* ---------------- Core Values ---------------- */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-foreground mb-6">
            Core Values
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Value title="Customer First">
              Every decision starts with customer success.
            </Value>
            <Value title="Integrity & Trust">
              Transparency in everything we do.
            </Value>
            <Value title="Innovation">We move fast and adapt faster.</Value>
            <Value title="Collaboration">Growth happens together.</Value>
            <Value title="Sustainability">
              Helping traditional industries grow long-term.
            </Value>
          </div>
        </section>

        {/* ---------------- Culture ---------------- */}
        <section className="grid md:grid-cols-2 gap-6 mt-14">
          <InfoCard title="How We Work">
            <ul className="space-y-1">
              <li>• Open communication & ownership</li>
              <li>• Continuous learning & improvement</li>
              <li>• Fast execution with accountability</li>
              <li>• Celebrate wins, learn from failures</li>
            </ul>
          </InfoCard>

          <InfoCard title="What We Expect">
            <ul className="space-y-1">
              <li>• Respect and empathy</li>
              <li>• Adaptability in a fast-moving environment</li>
              <li>• Attention to detail</li>
              <li>• Entrepreneurial mindset</li>
            </ul>
          </InfoCard>
        </section>

        {/* ---------------- Community ---------------- */}
        <section className="mt-14">
          <InfoCard title="Community & Responsibility">
            <p>
              Festovee is committed to supporting traditional industries,
              encouraging ethical trade, and contributing positively to the
              communities we work with.
            </p>
          </InfoCard>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section className="mt-14">
          <div className="rounded-xl border border-slate-200 dark:border-border/60 bg-background p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-foreground mb-2">
              Get in Touch
            </h2>
            <p className="text-muted-foreground mb-3">
              Are you a factory, shopkeeper, or exporter? We’d love to connect.
            </p>
            <p className="font-medium">📞 +91 74044 52903</p>
            <p className="font-medium">✉️ festovee.in@gmail.com</p>
          </div>
        </section>

        {/* ---------------- Footer ---------------- */}
        <footer className="mt-16 text-center text-sm text-slate-500 dark:text-muted-foreground border-t border-slate-200 dark:border-border/60 pt-6">
          © {year} Festovee. Bridging traditional markets with modern
          technology.
        </footer>
      </div>
    </main>
  );
}

/* ---------------- Components ---------------- */

function InfoCard({ title, children }) {
  return (
    <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-6 shadow-sm dark:shadow-none">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-foreground mb-2">
        {title}
      </h3>
      <div className="text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-6 text-center shadow-sm dark:shadow-none">
      <div className="text-3xl font-bold text-slate-900 dark:text-foreground">
        {value}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function Value({ title, children }) {
  return (
    <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-5 shadow-sm dark:shadow-none">
      <h4 className="font-semibold text-slate-900 dark:text-foreground">
        {title}
      </h4>
      <p className="text-sm text-muted-foreground mt-1">{children}</p>
    </div>
  );
}
