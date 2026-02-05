// "use client";

// import { PackageIcon, ShoppingCart, Menu } from "lucide-react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useSelector } from "react-redux";
// import { useUser, useClerk, UserButton, Protect } from "@clerk/nextjs";
// import { assets } from "@/assets/assets";
// import Image from "next/image";
// import SearchBar from "./SearchBar";

// // shadcn
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/ui/dropdown-menu";
// import { Button } from "@/components/ui/button";
// import { useEffect, useState } from "react";
// import ThemeToggle from "./theme-toggle";
// import { useTheme } from "next-themes";

// const Navbar = () => {
//   const { user } = useUser();
//   const { openSignIn } = useClerk();
//   const router = useRouter();
//   const cartCount = useSelector((state) => state.cart.total);

//   const { resolvedTheme } = useTheme();
//   const [mounted, setMounted] = useState(false);
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   return (
//     <nav className="sticky top-0 z-50 bg-background border-b border-orange-100">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex items-center gap-4 h-16 whitespace-nowrap">
//           {/* LOGO (untouched structure) */}
//           <Link
//             href="/"
//             className="relative flex items-end text-4xl font-semibold"
//           >
//             {mounted && resolvedTheme && (
//               <Image
//                 src={resolvedTheme === "dark" ? assets.logoDark : assets.logo}
//                 alt="Festovee"
//                 className="w-9 h-auto"
//                 priority
//               />
//             )}

//             <span className="text-3xl relative top-1.5">
//               <span className="text-brand-accent">Fes</span>
//               <span className="dark:text-[#FBF9F7] text-brand-neutral">
//                 tovee
//               </span>
//               <span className="text-brand-accent text-4xl leading-none">.</span>
//             </span>

//             <Protect plan="plus">
//               <p className="absolute -top-1 -right-1 px-3 py-0.5 rounded-full text-xs font-semibold text-white bg-brand-accent">
//                 plus
//               </p>
//             </Protect>
//           </Link>

//           {/* SEARCH */}
//           <div className="flex-1 self-center min-w-0 px-4">
//             <SearchBar compact />
//           </div>

//           {/* DESKTOP LINKS */}
//           <div className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
//             <Link className="hover:hover:text-brand-accent" href="/">
//               Home
//             </Link>
//             <Link className="hover:hover:text-brand-accent" href="/shop">
//               Shop
//             </Link>
//             <Link className="hover:hover:text-brand-accent" href="/">
//               About
//             </Link>
//             <Link className="hover:hover:text-brand-accent" href="/">
//               Contact
//             </Link>
//           </div>

//           {/* THEME TOGGLE */}
//           <ThemeToggle />

//           {/* CART */}
//           <Link
//             href="/cart"
//             className="relative text-muted-foreground hover:text-[#ea8813ff]"
//           >
//             <ShoppingCart size={23} />
//             {cartCount > 0 && (
//               <span className="absolute -top-1 -right-1 text-[9px] bg-primary text-white rounded-full size-3.5 flex items-center justify-center">
//                 {cartCount}
//               </span>
//             )}
//           </Link>

//           {/* USER */}
//           {!user ? (
//             <Button
//               onClick={openSignIn}
//               size="sm"
//               className="
//                 bg-primary text-white
//                 hover:bg-[#d97706]
//                 active:bg-[#c2410c]
//                 rounded-full
//                 transition
//                 hover:scale-103 active:scale-95
//               "
//             >
//               Login
//             </Button>
//           ) : (
//             <UserButton>
//               <UserButton.MenuItems>
//                 <UserButton.Action
//                   labelIcon={<PackageIcon size={16} />}
//                   label="My Orders"
//                   onClick={() => router.push("/orders")}
//                 />
//               </UserButton.MenuItems>
//             </UserButton>
//           )}

//           {/* MOBILE MENU */}
//           <div className="lg:hidden">
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="
//                     text-muted-foreground
//                     hover:text-[#ea8813ff]
//                     hover:bg-primary/10
//                   "
//                 >
//                   <Menu size={22} />
//                 </Button>
//               </DropdownMenuTrigger>

//               <DropdownMenuContent align="end" className="w-40 border-border">
//                 <DropdownMenuItem onClick={() => router.push("/")}>
//                   Home
//                 </DropdownMenuItem>
//                 <DropdownMenuItem onClick={() => router.push("/shop")}>
//                   Shop
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>About</DropdownMenuItem>
//                 <DropdownMenuItem>Contact</DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import { PackageIcon, ShoppingCart, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useUser, useClerk, UserButton, Protect } from "@clerk/nextjs";
import { assets } from "@/assets/assets";
import Image from "next/image";
import SearchBar from "./SearchBar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./theme-toggle";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const router = useRouter();
  const cartCount = useSelector((state) => state.cart.total);
  const { resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <>
      {/* 🔍 MOBILE SEARCH OVERLAY */}
      <div
        className={`
          fixed inset-x-0 top-0 z-[100]
          bg-background border-b
          transition-transform duration-300
          sm:hidden
          ${mobileSearchOpen ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="h-16 flex items-center gap-2 px-4">
          <SearchBar autoFocus />
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setMobileSearchOpen(false)}
          >
            <X size={18} />
          </Button>
        </div>
      </div>

      {/* 🧭 NAVBAR */}
      <nav className="sticky top-0 z-50 bg-background border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center h-16 gap-3">
            {/* LOGO */}
            <Link
              href="/"
              className={`flex items-end font-semibold transition-opacity sm:opacity-100 ${
                mobileSearchOpen
                  ? "opacity-0 pointer-events-none sm:pointer-events-auto"
                  : ""
              }`}
            >
              {mounted && resolvedTheme && (
                <Image
                  src={resolvedTheme === "dark" ? assets.logoDark : assets.logo}
                  alt="Festovee"
                  className="w-8 sm:w-9 h-auto"
                  priority
                />
              )}
              <span className="text-2xl sm:text-3xl ml-1 relative top-1">
                <span className="text-brand-accent">Fes</span>
                <span className="text-brand-neutral dark:text-[#FBF9F7]">
                  tovee
                </span>
                <span className="text-brand-accent">.</span>
              </span>

              <Protect plan="plus">
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-brand-accent text-white">
                  plus
                </span>
              </Protect>
            </Link>

            {/* DESKTOP SEARCH */}
            <div className="hidden sm:flex flex-1 px-4">
              <SearchBar />
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2 ml-auto">
              {/* MOBILE SEARCH ICON */}
              <Button
                size="icon"
                variant="ghost"
                className="sm:hidden"
                onClick={() => setMobileSearchOpen(true)}
              >
                <Search size={20} />
              </Button>

              {/* THEME (desktop only) */}
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>

              {/* CART (desktop only) */}
              <Link
                href="/cart"
                className="relative hidden sm:block text-muted-foreground hover:text-[#ea8813ff]"
              >
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 text-[9px] bg-primary text-white rounded-full size-3.5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* USER (always visible) */}
              {!user ? (
                <Button onClick={openSignIn} size="sm" className="rounded-full">
                  Login
                </Button>
              ) : (
                <UserButton>
                  <UserButton.MenuItems>
                    <UserButton.Action
                      label="My Orders"
                      labelIcon={<PackageIcon size={16} />}
                      onClick={() => router.push("/orders")}
                    />
                  </UserButton.MenuItems>
                </UserButton>
              )}

              {/* HAMBURGER */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost">
                    <Menu size={22} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onClick={() => router.push("/")}>
                    Home
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/shop")}>
                    Shop
                  </DropdownMenuItem>
                  <DropdownMenuItem>About</DropdownMenuItem>
                  <DropdownMenuItem>Contact</DropdownMenuItem>
                  <DropdownMenuItem>
                    <ThemeToggle />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
