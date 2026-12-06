import type { Metadata } from "next";
import "@fontsource/noto-sans/400.css";
import "@fontsource/noto-sans/500.css";
import "@fontsource/noto-sans/600.css";
import "@fontsource/noto-sans/700.css";
import "@fontsource/noto-sans-bengali/400.css";
import "@fontsource/noto-sans-bengali/500.css";
import "@fontsource/noto-sans-bengali/600.css";
import "@fontsource/noto-sans-bengali/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import { MarketplaceProvider } from "@/components/MarketplaceProvider";
import "./globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAF9F6] text-zinc-900 antialiased selection:bg-[#1B4332] selection:text-white"
      >
        <MarketplaceProvider>{children}</MarketplaceProvider>
      </body>
    </html>
  );
}
