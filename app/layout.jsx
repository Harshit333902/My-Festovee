import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import AIAdvisorChat from "@/components/AIAdvisorChat";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Festovee. - Shop smarter",
  description: "Festovee. - Shop smarter",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} antialiased`}>
        <Providers>{children}</Providers>
        <AIAdvisorChat />
      </body>
    </html>
  );
}
