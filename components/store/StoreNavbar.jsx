"use client";

import { assets } from "@/assets/assets";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "../theme-toggle";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

const StoreNavbar = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="flex items-center justify-between px-12 py-3 border-b border-slate-200 bg-background">
      {/* LOGO */}
      <Link href="/" className="relative flex items-end text-4xl font-semibold">
        {mounted && resolvedTheme && (
          <Image
            src={resolvedTheme === "dark" ? assets.logoDark : assets.logo}
            alt="Festovee"
            className="w-9 h-auto"
            priority
          />
        )}

        <span className="text-3xl relative top-1.5">
          <span className="text-brand-accent">Fes</span>
          <span className="dark:text-[#FBF9F7] text-brand-neutral">tovee</span>
          <span className="text-brand-accent text-4xl leading-none">.</span>
        </span>
      </Link>

      {/* ACTIONS */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        {session && (
          <Button
            onClick={() => signOut({ callbackUrl: "/" })}
            variant="destructive"
            size="sm"
            className="rounded-full"
          >
            Logout
          </Button>
        )}
      </div>
    </nav>
  );
};

export default StoreNavbar;
