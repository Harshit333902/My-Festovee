"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "../theme-toggle";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useSession, signOut } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const AdminNavbar = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { data: session } = useSession();
  const user = session?.user;

  useEffect(() => {
    setMounted(true);
  }, []);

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
      </Link>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        {user && (
          <>
            <p>Hi, {user.name?.split(" ")[0]}</p>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User"}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  ) : (
                    <span className="text-sm font-medium">U</span>
                  )}
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => signOut()}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminNavbar;
