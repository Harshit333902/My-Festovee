"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      toast.error("Invalid email or password");
      setLoading(false);
    } else {
      await signIn("credentials", {
        email,
        password,
        redirect: true,
        callbackUrl: "/",
      });
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex items-center justify-center
        bg-linear-to-br
        from-slate-50 to-slate-100
        dark:from-background dark:to-background
        px-4
      "
    >
      <Card className="w-full max-w-md shadow-lg border-slate-200 dark:border-border">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-semibold">Welcome back</CardTitle>
          <CardDescription>Sign in to your Festovee account</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Credentials form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />

            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <Separator />
            <span
              className="
                absolute left-1/2 -translate-x-1/2 -top-3
                bg-card px-2 text-xs text-muted-foreground
              "
            >
              OR
            </span>
          </div>

          {/* Google login */}
          <Button
            variant="outline"
            className="
              w-full h-11
              flex items-center justify-center gap-3
              border border-slate-300 dark:border-border
              bg-white dark:bg-background
              hover:bg-slate-50 dark:hover:bg-muted
            "
            onClick={() => signIn("google", { callbackUrl: "/" })}
          >
            {/* Google logo */}
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.02 1.53 7.4 2.8l5.44-5.44C33.18 3.6 28.9 1.5 24 1.5 14.96 1.5 7.33 6.98 4.26 14.7l6.34 4.93C12.18 13.4 17.63 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.5 24.5c0-1.63-.15-3.2-.43-4.73H24v9.02h12.7c-.55 2.9-2.18 5.35-4.64 7.03l7.14 5.53C43.42 37.4 46.5 31.5 46.5 24.5z"
              />
              <path
                fill="#FBBC05"
                d="M10.6 28.87a14.8 14.8 0 010-9.24l-6.34-4.93a23.97 23.97 0 000 19.1l6.34-4.93z"
              />
              <path
                fill="#34A853"
                d="M24 46.5c6.48 0 11.92-2.13 15.9-5.8l-7.14-5.53c-1.99 1.34-4.53 2.14-8.76 2.14-6.37 0-11.82-3.9-13.4-9.13l-6.34 4.93C7.33 41.02 14.96 46.5 24 46.5z"
              />
            </svg>
            <span className="text-sm font-medium">Continue with Google</span>
          </Button>

          {/* Register link */}
          <p className="text-center text-sm text-muted-foreground">
            Don’t have an account?{" "}
            <Link
              href="/auth/register"
              className="text-brand-accent hover:underline"
            >
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
