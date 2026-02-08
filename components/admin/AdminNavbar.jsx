"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import ThemeToggle from "../theme-toggle";
import { assets } from "@/assets/assets";
import { Button } from "@/components/ui/button";

const AdminNavbar = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header
      className="
        flex items-center justify-between
        px-6 lg:px-12 py-3
        border-b border-slate-200 dark:border-border
        bg-background
      "
    >
      {/* Logo */}
      <Link href="/" className="flex items-end font-semibold select-none">
        {mounted && resolvedTheme && (
          <Image
            src={resolvedTheme === "dark" ? assets.logoDark : assets.logo}
            alt="Festovee"
            width={36}
            height={36}
            priority
            className="mr-1"
          />
        )}

        <span className="text-3xl relative top-1">
          <span className="text-brand-accent">Fes</span>
          <span className="text-brand-neutral dark:text-[#FBF9F7]">tovee</span>
          <span className="text-brand-accent">.</span>
        </span>
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        <Button
          variant="destructive"
          size="sm"
          onClick={() => signOut()}
          className="rounded-full"
        >
          Logout
        </Button>
      </div>
    </header>
  );
};

export default AdminNavbar;
