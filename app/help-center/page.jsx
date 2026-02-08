"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-background text-slate-700 dark:text-foreground">
      <div className="max-w-5xl mx-auto px-5 py-12">
        {/* Header */}
        <header className="mb-10">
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
          <h1 className="text-4xl font-semibold text-slate-900 dark:text-foreground mb-3">
            Help Center
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Get assistance, learn how Festovee works, and contact our support
            team directly.
          </p>
        </header>

        {/* Quick Help Cards */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          <HelpCard
            title="Getting Started"
            desc="Create an account and begin selling or buying."
          />
          <HelpCard
            title="Payments & Billing"
            desc="Invoices, refunds, and payment methods."
          />
          <HelpCard
            title="Orders & Tracking"
            desc="Track shipments and manage issues."
          />
          <HelpCard
            title="Account & Security"
            desc="Passwords, access, and safety."
          />
          <HelpCard
            title="For Sellers & Factories"
            desc="Onboarding, listings, compliance."
          />
          <HelpCard
            title="Technical Support"
            desc="Bugs, errors, and system issues."
          />
        </section>

        {/* Contact Form */}
        <Section title="Contact Support">
          <ContactForm />
        </Section>

        {/* Footer */}
        <footer className="mt-14 pt-6 border-t border-slate-200 dark:border-border/60 text-sm text-slate-500 dark:text-muted-foreground">
          © {new Date().getFullYear()} Festovee Help Center — Built for growing
          businesses.
        </footer>
      </div>
    </main>
  );
}

/* ---------------- Contact Form ---------------- */

function ContactForm() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error"

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(formRef.current);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Server error:", data);
        throw new Error(data.error || "Request failed");
      }

      setStatus("success");
      formRef.current?.reset();

      toast.success("Email sent successfully!!");
    } catch (err) {
      console.error("Client error:", err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="
        bg-background border border-orange-100 dark:border-border/60
        rounded-xl p-6 space-y-6
      "
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <Input
          label="Your Name"
          name="name"
          placeholder="Enter your full name"
        />
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
        />
      </div>

      <Input
        label="Subject"
        name="subject"
        placeholder="What is this regarding?"
      />

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-foreground mb-1">
          Message
        </label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Describe your issue or question in detail..."
          className="
            w-full rounded-lg border border-border px-3 py-2 text-sm
            bg-background
            focus:border-[#ea8813ff]
            focus:ring-2 focus:ring-orange-200/50
            placeholder:text-slate-400
            dark:text-foreground dark:placeholder:text-muted-foreground
          "
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="
            rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white
            hover:bg-[#d97706] active:bg-[#c2410c]
            transition transform hover:scale-103 active:scale-95
            disabled:opacity-60 disabled:cursor-not-allowed
          "
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        <button
          type="reset"
          className="
            rounded-lg border border-border px-6 py-2 text-sm
            text-[#ea8813ff]
            hover:bg-primary/10 transition
          "
        >
          Reset
        </button>
      </div>

      {status === "success" && (
        <p className="text-sm text-green-600">
          Message sent successfully. Our team will contact you soon.
        </p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

/* ---------------- UI Primitives ---------------- */

function Input({ label, name, type = "text", placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-foreground mb-1">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="
          w-full rounded-lg border border-border px-3 py-2 text-sm
          bg-background
          focus:border-[#ea8813ff]
          focus:ring-2 focus:ring-orange-200/50
          placeholder:text-slate-400
          dark:text-foreground dark:placeholder:text-muted-foreground
        "
      />
    </div>
  );
}

function HelpCard({ title, desc }) {
  return (
    <div
      className="
        bg-[#F9FAFB] border border-orange-100
        dark:bg-card dark:border-border/60
        rounded-xl p-5
        hover:shadow-lg hover:border-border
        dark:hover:shadow-none
        transition transform hover:scale-103 active:scale-95
      "
    >
      <h3 className="font-medium text-slate-900 dark:text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-foreground mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}
