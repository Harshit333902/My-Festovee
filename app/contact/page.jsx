"use client";

import { useRef, useState } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const handleSubmit = async (e) => {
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
      await axios.post("/api/support", payload);
      setStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-16 flex justify-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-slate-800 dark:text-foreground">
            Contact Us
          </h1>
          <p className="mt-2 text-slate-500 dark:text-muted-foreground">
            Have a question or need help? Send us a message and we’ll get back
            to you.
          </p>
        </div>

        {/* Form */}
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
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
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
              disabled={loading}
              className="
                rounded-lg border border-border px-6 py-2 text-sm
                text-[#ea8813ff]
                hover:bg-primary/10 transition
              "
            >
              Reset
            </button>
          </div>

          {/* Status messages */}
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
      </div>
    </div>
  );
}
