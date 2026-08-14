import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "../styles.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/site/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: "Pearl & Lace Atelier — Handcrafted Luxury Engagement Supplies & Shabka Trays",
    template: "%s — Pearl & Lace Atelier",
  },
  description:
    "A small atelier of handcrafted luxury engagement supplies, Shabka trays, pearl mirrors, and ostrich feather fans, made slowly in limited numbers.",
  authors: [{ name: "Pearl & Lace Atelier" }],
  openGraph: {
    title: "Pearl & Lace Atelier — Handcrafted Luxury Engagement Supplies & Shabka Trays",
    description:
      "Luxury engagement Shabka trays, hand-beaded pearl mirrors, ostrich feather fans, and geode ring dishes, made to order.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Karla:wght@300;400;500&display=swap"
        />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </div>
      </body>
    </html>
  );
}
