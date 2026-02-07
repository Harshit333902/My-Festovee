"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/assets/assets";

export default function LogoIntro() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMounted(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1600);

    return () => clearTimeout(timer);
  }, []);

  // Prevent SSR hydration mismatch
  if (!mounted || !visible) return null;

  return (
    <div className="logo-intro-wrapper">
      <div className="logo-intro-fade">
        <Link href="/" className="logo-intro">
          <Image
            src={assets.logo}
            alt="Festovee"
            className="logo-icon"
            priority
          />

          <span className="logo-text">
            <span className="logo-fes">Fes</span>
            <span className="logo-tovee">tovee</span>
            <span className="logo-dot">.</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
