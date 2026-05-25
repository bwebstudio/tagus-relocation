import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { ClientAnalytics } from "./_components/ClientAnalytics";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://tagusrelocation.com"
  ),
  title: {
    default: "Tagus Relocation — Boutique relocation for Spain and Portugal",
    template: "%s · Tagus Relocation",
  },
  description:
    "Boutique relocation services for Spain and Portugal. Personal, premium, on the ground.",
  twitter: {
    card: "summary_large_image",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-stone font-sans">
        {children}
        <ClientAnalytics
          gaId={process.env.NEXT_PUBLIC_GA4_ID}
          pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID}
        />
        <Analytics />
      </body>
    </html>
  );
}
