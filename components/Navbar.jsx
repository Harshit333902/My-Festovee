"use client";

import { PackageIcon, ShoppingCart, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { assets } from "@/assets/assets";
import Image from "next/image";
import SearchBar from "./SearchBar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import ThemeToggle from "./theme-toggle";
import { useTheme } from "next-themes";

import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session, status } = useSession();
  const user = session?.user;

  const router = useRouter();
  const cartCount = useSelector((state) => state.cart.total);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-16 whitespace-nowrap">
          {/* ================= LOGO (UNCHANGED) ================= */}
          <Link
            href="/"
            className="relative flex items-end text-4xl font-semibold"
          >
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
              <span className="dark:text-[#FBF9F7] text-brand-neutral">
                tovee
              </span>
              <span className="text-brand-accent text-4xl leading-none">.</span>
            </span>
          </Link>
          {/* ==================================================== */}

          {/* SEARCH */}
          <div className="flex-1 self-center min-w-0 px-4">
            <SearchBar compact />
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
            <Link className="hover:text-brand-accent" href="/">
              Home
            </Link>
            <Link className="hover:text-brand-accent" href="/shop">
              Shop
            </Link>
            <Link className="hover:text-brand-accent" href="/about">
              About
            </Link>
            <Link className="hover:text-brand-accent" href="/contact">
              Contact
            </Link>
          </div>

          {/* THEME TOGGLE */}
          <ThemeToggle />

          {/* CART */}
          <Link
            href="/cart"
            className="relative text-muted-foreground hover:text-[#ea8813ff]"
          >
            <ShoppingCart size={23} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[9px] bg-primary text-white rounded-full size-3.5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ================= AUTH SECTION ================= */}
          {status !== "authenticated" ? (
            <Button
              onClick={() => router.push("/auth/login")}
              size="sm"
              className="
                bg-primary text-white
                hover:bg-[#d97706]
                active:bg-[#c2410c]
                rounded-full
                transition
                hover:scale-105 active:scale-95
              "
            >
              Login
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  {user?.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User"}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  ) : (
                    <PackageIcon size={20} />
                  )}
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-44">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-foreground">
                    {user?.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email}
                  </p>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => router.push("/profile")}>
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/orders")}>
                  My Orders
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/store")}>
                  Seller Dashboard
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-red-600 focus:text-red-600"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {/* ================================================== */}

          {/* MOBILE MENU */}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-[#ea8813ff]"
                >
                  <Menu size={22} />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-40 border-border">
                <DropdownMenuItem onClick={() => router.push("/")}>
                  Home
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/shop")}>
                  Shop
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/about")}>
                  About
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/contact")}>
                  Contact
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
