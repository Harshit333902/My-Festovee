// import { Outfit } from "next/font/google";
// import { Toaster } from "react-hot-toast";
// import StoreProvider from "@/app/StoreProvider";
// import "./globals.css";
// import { ClerkProvider } from "@clerk/nextjs";

// const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

// export const metadata = {
//   title: "Festovee. - Shop smarter",
//   description: "Festovee. - Shop smarter",
// };

// export default function RootLayout({ children }) {
//   return (
//     <ClerkProvider>
//       <html lang="en">
//         <body className={`${outfit.className} antialiased`}>
//           <StoreProvider>
//             <Toaster />
//             {children}
//           </StoreProvider>
//         </body>
//       </html>
//     </ClerkProvider>
//   );
// }

import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme-provider";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
  title: "Festovee. - Shop smarter",
  description: "Festovee. - Shop smarter",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${outfit.className} antialiased`}>
          <ThemeProvider>
            <StoreProvider>
              <Toaster />
              {children}
            </StoreProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
