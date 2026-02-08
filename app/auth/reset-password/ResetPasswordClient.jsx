"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import zxcvbn from "zxcvbn";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function ResetPasswordClient() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = zxcvbn(newPassword);

  const labels = ["Very weak", "Weak", "Okay", "Strong", "Very strong"];
  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-emerald-500",
  ];

  const submit = async () => {
    if (!token) {
      return toast.error("Invalid or missing reset token");
    }

    if (strength.score < 2) {
      return toast.error("Password is too weak");
    }

    try {
      setLoading(true);
      await axios.post("/api/auth/reset-password", {
        token,
        newPassword,
      });

      toast.success("Password reset successful");
      router.push("/auth/login");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-32 space-y-4">
      <h1 className="text-2xl font-semibold text-center">Reset Password</h1>

      <Input
        type="password"
        placeholder="New password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      {newPassword && (
        <div className="space-y-2">
          <div className="h-2 w-full bg-muted rounded">
            <div
              className={`h-2 rounded transition-all ${colors[strength.score]}`}
              style={{ width: `${(strength.score + 1) * 20}%` }}
            />
          </div>

          <p className="text-xs text-muted-foreground">
            {labels[strength.score]}
          </p>

          {strength.feedback.warning && (
            <p className="text-xs text-red-500">{strength.feedback.warning}</p>
          )}
        </div>
      )}

      <Button onClick={submit} disabled={loading} className="w-full">
        Reset Password
      </Button>
    </div>
  );
}
