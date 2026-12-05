"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBasket, Menu, X, Languages } from "lucide-react";
import { useMarketplace } from "./MarketplaceProvider";
import { UI_TEXT } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, toggleLang, totalBasketUnits, setIsBasketOpen } =
    useMarketplace();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHomePage = pathname === "/";
  const isInputsPage = pathname === "/inputs";
  const isPricesPage = pathname === "/prices";
  const isAdvisoryPage = pathname === "/advisory";
  const isSellPage = pathname === "/sell";
  const isPilotPage = pathname === "/pilot";
  const t = UI_TEXT[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
        >
          {t.brand}
        </Link>

        {/* Zone 2: Dedicated multi-page navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-zinc-600"
        >
          <Link
            href="/"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isHomePage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.marketplace}
          </Link>
          <Link
            href="/inputs"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isInputsPage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.inputs}
          </Link>
          <Link
            href="/prices"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isPricesPage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.prices}
          </Link>
          <Link
            href="/advisory"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isAdvisoryPage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.advisory}
          </Link>
          <Link
            href="/sell"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isSellPage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.sell}
          </Link>
          <Link
            href="/pilot"
            className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              isPilotPage ? "text-[#1B4332] font-semibold underline" : ""
            }`}
          >
            {t.nav.pilot}
          </Link>
        </nav>

        {/* Zone 3: One-click Bangla translation + Primary Basket action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={
              lang === "en"
                ? "Translate page to Bangla"
                : "Switch page to English"
            }
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
          >
            <Languages className="h-3.5 w-3.5 text-[#1B4332]" />
            <span>{lang === "en" ? "বাংলা" : "English"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsBasketOpen(true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
          >
            <ShoppingBasket className="h-4 w-4" />
            <span>{t.nav.basket}</span>
            <span className="font-mono tabular-nums">({totalBasketUnits})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-700 md:hidden"
        >
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.marketplace}
          </Link>
          <Link
            href="/inputs"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.inputs}
          </Link>
          <Link
            href="/prices"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.prices}
          </Link>
          <Link
            href="/advisory"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.advisory}
          </Link>
          <Link
            href="/sell"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.sell}
          </Link>
          <Link
            href="/pilot"
            onClick={() => setIsMobileMenuOpen(false)}
            className="whitespace-nowrap"
          >
            {t.nav.pilot}
          </Link>
        </nav>
      )}
    </header>
  );
}
