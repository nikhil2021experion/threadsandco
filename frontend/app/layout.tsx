import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Suspense } from "react";

import "./globals.css";

import { CartProvider } from "@/features/cart/context/cart-context";
import { WishlistProvider } from "@/features/wishlist/context/wishlist-context";
import SiteShell from "@/core-components/layout/site-shell";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "THREADS | Everyday. Elevated.",
  description:
    "Discover timeless clothing and everyday essentials at THREADS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Suspense fallback={null}>
          <CartProvider>
            <WishlistProvider>
              <SiteShell>{children}</SiteShell>
            </WishlistProvider>
          </CartProvider>
        </Suspense>
      </body>
    </html>
  );
}
