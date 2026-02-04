"use client";
import { assets } from "@/assets/assets";
import { useUser, UserButton, Protect } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "../theme-toggle";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const AdminNavbar = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const { user } = useUser();

  return (
    <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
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

        <Protect plan="plus">
          <p className="absolute -top-1 -right-1 px-3 py-0.5 rounded-full text-xs font-semibold text-white bg-brand-accent">
            plus
          </p>
        </Protect>
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <p>Hi, {user?.firstName}</p>
        <UserButton />
      </div>
    </div>
  );
};

export default AdminNavbar;
