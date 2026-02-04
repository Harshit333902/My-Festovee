// "use client";
// import { PackageIcon, Search, ShoppingCart } from "lucide-react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// // import { useState } from "react";
// import { useSelector } from "react-redux";
// import { useUser, useClerk, UserButton, Protect } from "@clerk/nextjs";
// import { assets } from "@/assets/assets";
// import Image from "next/image";
// import SearchBar from "./SearchBar";

// const Navbar = () => {
//   const { user } = useUser();
//   const { openSignIn } = useClerk();
//   const router = useRouter();

//   // const [search, setSearch] = useState("");
//   const cartCount = useSelector((state) => state.cart.total);

//   // const handleSearch = (e) => {
//   //   e.preventDefault();
//   //   router.push(`/shop?search=${search}`);
//   // };

//   return (
//     <nav className="relative bg-background">
//       <div className="mx-6">
//         <div className="flex items-center justify-between max-w-7xl mx-auto py-4  transition-all">
//           <Link
//             href="/"
//             className="relative flex items-end gap-0 text-4xl font-semibold text-slate-700"
//           >
//             <Image src={assets.logo} alt="" className="w-11 h-auto relative" />

//             <span className="relative top-1.5">
//               <span className="text-orange-600">Fes</span>tovee
//               <span className="text-orange-600 text-5xl leading-none">.</span>
//             </span>

//             <Protect plan="plus">
//               <p className="absolute top-1 -right-7 px-3 py-0.5 rounded-full flex items-center gap-2 text-xs font-semibold text-white bg-orange-500">
//                 plus
//               </p>
//             </Protect>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-muted-foreground">
//             <Link href="/">Home</Link>
//             <Link href="/shop">Shop</Link>
//             <Link href="/">About</Link>
//             <Link href="/">Contact</Link>

//             <SearchBar />

//             <Link
//               href="/cart"
//               className="relative flex items-center gap-2 text-muted-foreground"
//             >
//               <ShoppingCart size={18} />
//               Cart
//               <button className="absolute -top-1 left-3 text-[8px] text-white bg-slate-600 size-3.5 rounded-full">
//                 {cartCount}
//               </button>
//             </Link>

//             {!user ? (
//               <button
//                 onClick={openSignIn}
//                 className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
//               >
//                 Login
//               </button>
//             ) : (
//               <UserButton>
//                 <UserButton.MenuItems>
//                   <UserButton.Action
//                     labelIcon={<PackageIcon size={16} />}
//                     label="My Orders"
//                     onClick={() => router.push("/orders")}
//                   />
//                 </UserButton.MenuItems>
//               </UserButton>
//             )}
//           </div>

//           {/* Mobile User Button  */}
//           <div className="sm:hidden">
//             {user ? (
//               <div>
//                 <UserButton>
//                   <UserButton.MenuItems>
//                     <UserButton.Action
//                       labelIcon={<ShoppingCart size={16} />}
//                       label="Cart"
//                       onClick={() => router.push("/cart")}
//                     />
//                   </UserButton.MenuItems>
//                 </UserButton>
//                 <UserButton>
//                   <UserButton.MenuItems>
//                     <UserButton.Action
//                       labelIcon={<PackageIcon size={16} />}
//                       label="My Orders"
//                       onClick={() => router.push("/orders")}
//                     />
//                   </UserButton.MenuItems>
//                 </UserButton>
//               </div>
//             ) : (
//               <button
//                 onClick={openSignIn}
//                 className="px-7 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full"
//               >
//                 Login
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//       <hr className="border-gray-300" />
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import { PackageIcon, ShoppingCart, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useUser, useClerk, UserButton, Protect } from "@clerk/nextjs";
import { assets } from "@/assets/assets";
import Image from "next/image";
import SearchBar from "./SearchBar";

// shadcn
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import ThemeToggle from "./theme-toggle";
import { useTheme } from "next-themes";

const Navbar = () => {
  const { user } = useUser();
  const { openSignIn } = useClerk();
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
          {/* LOGO (untouched structure) */}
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

            <Protect plan="plus">
              <p className="absolute -top-1 -right-1 px-3 py-0.5 rounded-full text-xs font-semibold text-white bg-brand-accent">
                plus
              </p>
            </Protect>
          </Link>

          {/* SEARCH */}
          <div className="flex-1 self-center min-w-0 px-4">
            <SearchBar compact />
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
            <Link className="hover:hover:text-brand-accent" href="/">
              Home
            </Link>
            <Link className="hover:hover:text-brand-accent" href="/shop">
              Shop
            </Link>
            <Link className="hover:hover:text-brand-accent" href="/">
              About
            </Link>
            <Link className="hover:hover:text-brand-accent" href="/">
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

          {/* USER */}
          {!user ? (
            <Button
              onClick={openSignIn}
              size="sm"
              className="
                bg-primary text-white
                hover:bg-[#d97706]
                active:bg-[#c2410c]
                rounded-full
                transition
                hover:scale-103 active:scale-95
              "
            >
              Login
            </Button>
          ) : (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  labelIcon={<PackageIcon size={16} />}
                  label="My Orders"
                  onClick={() => router.push("/orders")}
                />
              </UserButton.MenuItems>
            </UserButton>
          )}

          {/* MOBILE MENU */}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="
                    text-muted-foreground
                    hover:text-[#ea8813ff]
                    hover:bg-primary/10
                  "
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
                <DropdownMenuItem>About</DropdownMenuItem>
                <DropdownMenuItem>Contact</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
