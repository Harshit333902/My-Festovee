"use client";

import { useState } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      await axios.post("/api/auth/forgot-password", { email });
      toast.success("If the email exists, a reset link was sent");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-32 space-y-4">
      <h1 className="text-2xl font-semibold text-center">Forgot Password</h1>

      <Input
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button onClick={submit} disabled={loading} className="w-full">
        Send Reset Link
      </Button>
    </div>
  );
}
