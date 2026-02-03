"use client";
import { assets } from "@/assets/assets";
import { useUser, UserButton, Protect } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

const AdminNavbar = () => {
  const { user } = useUser();

  return (
    <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
      <Link
        href="/"
        className="relative flex items-end text-4xl font-semibold text-slate-700"
      >
        <Image src={assets.logo} alt="Festovee" className="w-9 h-auto" />

        <span className="text-3xl relative top-1.5">
          <span className="text-[#ea8813ff]">Fes</span>tovee
          <span className="text-[#ea8813ff] text-4xl leading-none">.</span>
        </span>

        <Protect plan="plus">
          <p className="absolute -top-1 -right-1 px-3 py-0.5 rounded-full text-xs font-semibold text-white bg-[#ea8813ff]">
            plus
          </p>
        </Protect>
      </Link>
      <div className="flex items-center gap-3">
        <p>Hi, {user?.firstName}</p>
        <UserButton />
      </div>
    </div>
  );
};

export default AdminNavbar;
