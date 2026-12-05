import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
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
    "SHOSHYO is a digital agricultural marketplace connecting farmers, suppliers, retailers, and consumers with transparent pricing, direct connections, and better market access.",
  openGraph: {
    title: "SHOSHYO — Digital Agricultural Marketplace",
    description:
      "Buy and sell farming inputs and fresh produce with transparent pricing, direct connections, and better market access.",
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
      className={`${fraunces.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-zinc-900 antialiased selection:bg-[#1B4332] selection:text-white">
        {children}
      </body>
    </html>
  );
}
