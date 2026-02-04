"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { assets } from "@/assets/assets";

export function BrandLogo() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 🚫 Do not render Image until we KNOW the theme
  if (!mounted || !resolvedTheme) {
    return null;
  }

  const logoSrc = resolvedTheme === "dark" ? assets.logoDark : assets.logo;

  return (
    <Image
      src={logoSrc}
      alt="Festovee"
      width={36}
      height={36}
      className="w-9 h-auto"
      priority
    />
  );
}
