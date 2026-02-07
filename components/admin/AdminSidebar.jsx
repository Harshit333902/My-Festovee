"use client";

import { usePathname } from "next/navigation";
import {
  HomeIcon,
  ShieldCheckIcon,
  StoreIcon,
  TicketPercentIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useSession } from "next-auth/react";

const AdminSidebar = () => {
  const { data: session } = useSession();
  const user = session?.user;
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const sidebarLinks = [
    { name: "Dashboard", href: "/admin", icon: HomeIcon },
    { name: "Stores", href: "/admin/stores", icon: StoreIcon },
    { name: "Approve Store", href: "/admin/approve", icon: ShieldCheckIcon },
    { name: "Coupons", href: "/admin/coupons", icon: TicketPercentIcon },
  ];

  return (
    <aside
      className={`
        relative h-full
        border-r border-slate-200 dark:border-border/60
        bg-background
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-16" : "w-60"}
      `}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
        className="
          absolute -right-3 top-6 z-10
          h-7 w-7 rounded-full
          bg-background border border-border
          shadow-sm
          hover:bg-muted
        "
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </Button>

      <div className="flex flex-col items-center gap-3 pt-8 px-3">
        {user.image && (
          <Image
            src={user.image}
            alt=""
            width={56}
            height={56}
            className="rounded-full shadow-md"
          />
        )}

        {!collapsed && (
          <p className="text-slate-700 dark:text-foreground font-medium text-sm text-center">
            {user.name}
          </p>
        )}
      </div>

      <nav className="mt-8 space-y-1">
        {sidebarLinks.map((link, index) => {
          const active = pathname === link.href;

          return (
            <Link key={index} href={link.href}>
              <Button
                variant="ghost"
                className={`
                  relative w-full rounded-none
                  justify-${collapsed ? "center" : "start"}
                  gap-3 px-3
                  text-slate-500 dark:text-muted-foreground
                  hover:bg-slate-50 dark:hover:bg-muted
                  ${active && "bg-slate-100 dark:bg-muted"}
                `}
              >
                <link.icon size={18} />

                {!collapsed && <span className="text-sm">{link.name}</span>}

                {active && (
                  <span
                    className="
                      absolute right-0 top-1.5 bottom-1.5
                      w-1 sm:w-1.5 rounded-l
                      bg-brand-accent
                    "
                  />
                )}
              </Button>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
