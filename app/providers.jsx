"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/components/theme-provider";
import StoreProvider from "@/app/StoreProvider";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <StoreProvider>
          <Toaster />
          {children}
        </StoreProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
 