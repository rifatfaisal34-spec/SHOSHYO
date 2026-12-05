import type { Metadata } from "next";
import {
  Noto_Sans,
  Noto_Sans_Bengali,
  IBM_Plex_Mono,
} from "next/font/google";
import { MarketplaceProvider } from "@/components/MarketplaceProvider";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHOSHYO — Digital Agricultural Marketplace",
  description:
    "SHOSHYO is a digital agricultural marketplace connecting farmers, suppliers, retailers, and consumers in Bangladesh with transparent pricing, direct connections, and better market access.",
  openGraph: {
    title: "SHOSHYO — Digital Agricultural Marketplace",
    description:
      "Buy and sell farming inputs and fresh Bangladeshi produce with transparent pricing, direct connections, and bKash pickup settlement.",
    type: "website",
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
      suppressHydrationWarning
      className={`${notoSans.variable} ${notoBengali.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAF9F6] text-zinc-900 antialiased selection:bg-[#1B4332] selection:text-white"
      >
        <MarketplaceProvider>{children}</MarketplaceProvider>
      </body>
    </html>
  );
}
