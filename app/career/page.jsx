"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-background text-slate-700 dark:text-foreground">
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
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-800 dark:text-foreground">
            Careers at Festovee
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            We’re building the future of export and manufacturing technology —
            helping Indian businesses reach global markets with confidence.
          </p>

          <p className="mt-2 text-muted-foreground">
            If you enjoy solving real-world problems and working in a
            fast-growing startup, Festovee is a place where your work truly
            matters.
          </p>
        </section>

        {/* ---------------- Why Work With Us ---------------- */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-foreground mb-6">
            Why Work With Us
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Reason title="Real Impact">
              Your work directly empowers factories and manufacturers to scale
              globally.
            </Reason>

            <Reason title="High-Growth Environment">
              Join early and grow with a company expanding across India.
            </Reason>

            <Reason title="Collaborative Culture">
              Work with engineers, designers, and operators who care deeply
              about quality.
            </Reason>

            <Reason title="Learning & Mentorship">
              Exposure to real business problems and guidance from experienced
              professionals.
            </Reason>

            <Reason title="Ownership & Responsibility">
              Take charge of meaningful projects and see your ideas go live.
            </Reason>
          </div>
        </section>

        {/* ---------------- Teams ---------------- */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-foreground mb-6">
            Teams You Can Join
          </h2>

          <Team title="Media & Communications">
            Content Creators, Scriptwriters, Video Editors, Social Media
            Managers
          </Team>

          <Team title="Design & Animation">
            Graphic Designers, Motion Designers, UI/UX Designers
          </Team>

          <Team title="IT & Development">
            Frontend, Backend, Full-Stack Developers, QA Engineers, DevOps
          </Team>

          <Team title="Management & Operations">
            Operations Executives, Business Development, Client Relationship
            Managers
          </Team>

          <Team title="Research & Development">
            Market Analysts, Data Analysts, Product Researchers
          </Team>
        </section>

        {/* ---------------- Internships ---------------- */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-foreground mb-4">
            Internships at Festovee
          </h2>

          <p className="text-muted-foreground max-w-3xl">
            We offer structured internships throughout the year for students and
            early-career professionals who want hands-on startup experience.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <InfoBox title="What Interns Get">
              Certificate of Completion, Experience Letter, Recommendation
              Letter, Festovee goodies, and performance-based role extensions.
            </InfoBox>

            <InfoBox title="Who Can Apply">
              Students, fresh graduates, early-career professionals, and curious
              learners.
            </InfoBox>
          </div>
        </section>

        {/* ---------------- Open Positions ---------------- */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-foreground mb-3">
            Open Positions
          </h2>
          <p className="text-muted-foreground">
            To know about current or upcoming roles, reach out to us directly:
          </p>
          <p className="mt-2 font-medium text-slate-800 dark:text-foreground">
            📧 festovee.in@gmail.com
          </p>
        </section>

        {/* ---------------- How to Apply ---------------- */}
        <section className="mt-16">
          <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-foreground mb-2">
              How to Apply
            </h2>

            <ul className="list-disc ml-5 mt-3 space-y-1 text-muted-foreground">
              <li>Resume</li>
              <li>Portfolio (if applicable)</li>
              <li>Preferred team or role</li>
              <li>A short note on why you want to join Festovee</li>
            </ul>

            <p className="mt-4 text-slate-700 dark:text-foreground">
              Send your application to <strong>festovee.in@gmail.com</strong>
            </p>

            <p className="text-sm text-slate-500 dark:text-muted-foreground mt-1">
              We usually respond within 3–7 working days.
            </p>
          </div>
        </section>

        {/* ---------------- Footer ---------------- */}
        <footer className="mt-20 text-center text-sm text-slate-500 dark:text-muted-foreground border-t border-slate-200 dark:border-border/60 pt-6">
          © {new Date().getFullYear()} Festovee. Building meaningful careers.
        </footer>
      </div>
    </main>
  );
}

/* ---------------- Components ---------------- */

function Reason({ title, children }) {
  return (
    <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-5 shadow-sm dark:shadow-none">
      <h3 className="font-semibold text-slate-800 dark:text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function Team({ title, children }) {
  return (
    <div className="mb-4">
      <h3 className="font-medium text-slate-800 dark:text-foreground">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm mt-1">{children}</p>
    </div>
  );
}

function InfoBox({ title, children }) {
  return (
    <div className="bg-background border border-slate-200 dark:border-border/60 rounded-xl p-5">
      <h4 className="font-medium text-slate-800 dark:text-foreground">
        {title}
      </h4>
      <p className="text-muted-foreground text-sm mt-2">{children}</p>
    </div>
  );
}
