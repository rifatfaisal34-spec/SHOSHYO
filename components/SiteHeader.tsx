"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBasket, Menu, X, Languages } from "lucide-react";
import { useMarketplace } from "./MarketplaceProvider";
import { UI_TEXT } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, toggleLang, totalBasketUnits, setIsBasketOpen } =
    useMarketplace();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = UI_TEXT[lang];

  const navItems = [
    {
      href: "/",
      label: t.nav.marketplace,
      active: pathname === "/" || pathname === "/inputs",
    },
    {
      href: "/prices",
      label: t.nav.prices,
      active: pathname === "/prices",
    },
    {
      href: "/sell",
      label: t.nav.sell,
      active: pathname === "/sell",
    },
    {
      href: "/advisory",
      label: t.nav.advisory,
      active: pathname === "/advisory",
    },
    {
      href: "/pilot",
      label: t.nav.pilot,
      active: pathname === "/pilot",
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3.5">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
        >
          <Image
            src="/shoshyo-logo.svg"
            alt="SHOSHYO"
            width={42}
            height={42}
            priority
            referrerPolicy="no-referrer"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span>{t.brand}</span>
        </Link>

        {/* Single Clear 5-Item Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium text-zinc-600"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`rounded-lg px-3 py-2 transition-colors whitespace-nowrap shrink-0 ${
                item.active
                  ? "bg-[#1B4332]/10 font-semibold text-[#1B4332]"
                  : "hover:bg-zinc-100 hover:text-zinc-950"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Language Toggle & Basket */}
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
            <span className="tabular-nums">({totalBasketUnits})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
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
          className="flex flex-col gap-1 border-t border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-700 md:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`rounded-lg px-3 py-2.5 transition-colors whitespace-nowrap ${
                item.active
                  ? "bg-[#1B4332]/10 font-semibold text-[#1B4332]"
                  : "hover:bg-zinc-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
