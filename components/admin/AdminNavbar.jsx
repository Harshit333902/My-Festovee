"use client";
import { assets } from "@/assets/assets";
import { useUser, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

const AdminNavbar = () => {
  const { user } = useUser();

  return (
    <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
      <Link
        href="/"
        className="relative flex items-end gap-0 text-4xl font-semibold text-slate-700"
      >
        <Image src={assets.logo} alt="" className="w-11 h-auto relative" />

        <span className="relative top-1.5">
          <span className="text-green-600">Fes</span>tovee
          <span className="text-green-600 text-5xl leading-none">.</span>
        </span>

        <p className="absolute -top-1 -right-7 px-3 py-0.5 rounded-full flex items-center gap-2 text-xs font-semibold text-white bg-green-500">
          plus
        </p>
      </Link>
      <div className="flex items-center gap-3">
        <p>Hi, {user?.firstName}</p>
        <UserButton />
      </div>
    </div>
  );
};

export default AdminNavbar;
