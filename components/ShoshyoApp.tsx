"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight } from "lucide-react";
import {
  BANGLADESH_DIVISIONS,
  HARVEST_CATEGORIES,
  INPUT_CATEGORIES,
  type BangladeshDivision,
  type Category,
  type MarketplaceListing,
} from "@/lib/marketplace-data";
import {
  CATEGORY_LABELS,
  DIVISION_LABELS,
  LISTING_BN,
  UI_TEXT,
} from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { HeroSlideshow } from "./HeroSlideshow";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { BasketDrawer } from "./BasketDrawer";

type SortOption = "featured" | "price-asc" | "price-desc" | "stock-desc";
type MarketplaceGroup = "all" | "harvests" | "inputs";

function sortListings(list: MarketplaceListing[], sortBy: SortOption) {
  if (sortBy === "price-asc") {
    return [...list].sort(
      (a, b) =>
        a.farmGatePriceBdt +
        a.platformLogisticsBdt -
        (b.farmGatePriceBdt + b.platformLogisticsBdt)
    );
  }
  if (sortBy === "price-desc") {
    return [...list].sort(
      (a, b) =>
        b.farmGatePriceBdt +
        b.platformLogisticsBdt -
        (a.farmGatePriceBdt + a.platformLogisticsBdt)
    );
  }
  if (sortBy === "stock-desc") {
    return [...list].sort((a, b) => b.stockQty - a.stockQty);
  }
  return list;
}

export function ShoshyoApp() {
  const {
    lang,
    listings,
    addToBasket,
    setIsBasketOpen,
    toastMessage,
    dismissToast,
    pilotTransactions,
  } = useMarketplace();

  const t = UI_TEXT[lang];

  const [activeGroup, setActiveGroup] = useState<MarketplaceGroup>("all");
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>(
    "All"
  );
  const [selectedDivision, setSelectedDivision] = useState<
    "All" | BangladeshDivision
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeListing, setActiveListing] =
    useState<MarketplaceListing | null>(null);

  const coveredDivisionsCount = useMemo(
    () => new Set(listings.map((l) => l.division)).size,
    [listings]
  );

  const groupCounts = useMemo(
    () => ({
      all: listings.length,
      harvests: listings.filter((l) => HARVEST_CATEGORIES.includes(l.category))
        .length,
      inputs: listings.filter((l) => INPUT_CATEGORIES.includes(l.category))
        .length,
    }),
    [listings]
  );

  const availableCategories = useMemo<Category[]>(() => {
    if (activeGroup === "harvests") return HARVEST_CATEGORIES;
    if (activeGroup === "inputs") return INPUT_CATEGORIES;
    return [...HARVEST_CATEGORIES, ...INPUT_CATEGORIES];
  }, [activeGroup]);

  const handleGroupChange = (nextGroup: MarketplaceGroup) => {
    setActiveGroup(nextGroup);
    if (
      selectedCategory !== "All" &&
      ((nextGroup === "harvests" &&
        !HARVEST_CATEGORIES.includes(selectedCategory)) ||
        (nextGroup === "inputs" &&
          !INPUT_CATEGORIES.includes(selectedCategory)))
    ) {
      setSelectedCategory("All");
    }
  };

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = listings.filter((item) => {
      if (
        activeGroup === "harvests" &&
        !HARVEST_CATEGORIES.includes(item.category)
      ) {
        return false;
      }
      if (activeGroup === "inputs" && !INPUT_CATEGORIES.includes(item.category)) {
        return false;
      }
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedDivision !== "All" && item.division !== selectedDivision) {
        return false;
      }
      if (!q) return true;
      const bnItem = LISTING_BN[item.id];
      const catBn = CATEGORY_LABELS[item.category]?.bn || "";
      const divBn = DIVISION_LABELS[item.division]?.bn || "";
      return (
        item.title.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.division.toLowerCase().includes(q) ||
        item.originRegion.toLowerCase().includes(q) ||
        item.upazila.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (bnItem && bnItem.title.toLowerCase().includes(q)) ||
        catBn.toLowerCase().includes(q) ||
        divBn.toLowerCase().includes(q)
      );
    });
    return sortListings(filtered, sortBy);
  }, [
    listings,
    activeGroup,
    selectedCategory,
    selectedDivision,
    searchQuery,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main id="top">
        {/* Section 1: Full-Bleed Bangladeshi Farming Background Slideshow Hero */}
        <HeroSlideshow lang={lang}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200">
            {t.hero.kicker}
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed tracking-[0.01em] text-zinc-100/90">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#marketplace"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/sell"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/35 bg-black/25 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-white/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>
        </HeroSlideshow>

        {/* Market Summary Strip */}
        <section
          aria-label="Marketplace Summary"
          className="border-b border-zinc-200/80 bg-[#FAF9F6]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-8">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div>
                <div className="text-2xl font-semibold tabular-nums text-zinc-900">
                  {coveredDivisionsCount} / 8
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat1Label}
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold tabular-nums text-zinc-900">
                  3.5%–5.0%
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat2Label}
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold tabular-nums text-zinc-900">
                  {t.hero.stat3Value}
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat3Label}
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold tabular-nums text-zinc-900">
                  {pilotTransactions.length} {t.hero.stat4Suffix}
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat4Label}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Unified Direct Marketplace (Harvests & Farm Inputs in One Clean Place) */}
        <section
          id="marketplace"
          className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                {t.marketplace.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
                {t.marketplace.subtitle}
              </p>
            </div>

            {/* Single Clean Group Switcher */}
            <div
              role="tablist"
              aria-label="Browse marketplace sections"
              className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#F0EEE8] p-1 md:self-auto"
            >
              {(
                [
                  {
                    key: "all",
                    label: t.marketplace.dirAll,
                    count: groupCounts.all,
                  },
                  {
                    key: "harvests",
                    label: t.marketplace.dirProduce,
                    count: groupCounts.harvests,
                  },
                  {
                    key: "inputs",
                    label: t.marketplace.dirInputs,
                    count: groupCounts.inputs,
                  },
                ] as const
              ).map((tab) => {
                const active = activeGroup === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGroupChange(tab.key)}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {tab.label}{" "}
                    <span className="tabular-nums text-zinc-400">
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Clean Search & Filter Bar */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.marketplace.searchPlaceholder}
                aria-label="Search marketplace lots"
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by product category"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as "All" | Category)
              }
              className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none lg:col-span-3"
            >
              <option value="All">{t.marketplace.allCategories}</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]?.[lang] || cat}
                </option>
              ))}
            </select>

            <select
              aria-label={
                lang === "bn"
                  ? "বিভাগ অনুযায়ী ফিল্টার করুন"
                  : "Filter by Bangladesh division"
              }
              value={selectedDivision}
              onChange={(e) =>
                setSelectedDivision(e.target.value as "All" | BangladeshDivision)
              }
              className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none lg:col-span-2"
            >
              <option value="All">{DIVISION_LABELS.All[lang]}</option>
              {BANGLADESH_DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {DIVISION_LABELS[div][lang]}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort marketplace lots"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none lg:col-span-2"
            >
              <option value="featured">{t.marketplace.sortFeatured}</option>
              <option value="price-asc">{t.marketplace.sortLow}</option>
              <option value="price-desc">{t.marketplace.sortHigh}</option>
              <option value="stock-desc">{t.marketplace.sortStock}</option>
            </select>
          </div>

          {filteredListings.length === 0 ? (
            <div className="mt-8 rounded-xl border border-zinc-200 bg-white px-6 py-14 text-center">
              <p className="font-[family-name:var(--font-display)] text-lg font-medium text-zinc-900">
                {t.marketplace.emptyTitle}
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                {t.marketplace.emptySubtitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveGroup("all");
                  setSelectedCategory("All");
                  setSelectedDivision("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400"
              >
                {t.marketplace.resetFilters}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ProductCard
                  key={listing.id}
                  listing={listing}
                  onSelect={(item) => setActiveListing(item)}
                  onQuickAdd={(item) => addToBasket(item, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: How SHOSHYO Works (Clean Informational Summary, No Competing Links) */}
        <section
          id="network"
          className="border-t border-zinc-200/80 bg-[#F3F1EB]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900">
                {t.valueProp.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {t.valueProp.subtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 md:grid-cols-3">
              <div>
                <div className="text-xs text-zinc-500">{t.valueProp.p1Tag}</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">
                  {t.valueProp.p1Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.p1Body}
                </p>
              </div>
              <div>
                <div className="text-xs text-zinc-500">{t.valueProp.p2Tag}</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">
                  {t.valueProp.p2Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.p2Body}
                </p>
              </div>
              <div>
                <div className="text-xs text-zinc-500">{t.valueProp.p3Tag}</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">
                  {t.valueProp.p3Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.p3Body}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer Matching the Exact 5 Primary Destinations */}
      <footer className="border-t border-zinc-200 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Image
              src="/shoshyo-logo.svg"
              alt=""
              width={30}
              height={30}
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-zinc-900">
              {t.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.copyright}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-zinc-900">
              {t.nav.marketplace}
            </Link>
            <Link href="/prices" className="hover:text-zinc-900">
              {t.nav.prices}
            </Link>
            <Link href="/sell" className="hover:text-zinc-900">
              {t.nav.sell}
            </Link>
            <Link href="/advisory" className="hover:text-zinc-900">
              {t.nav.advisory}
            </Link>
            <Link href="/pilot" className="hover:text-zinc-900">
              {t.nav.pilot}
            </Link>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 rounded-xl border border-zinc-200 bg-zinc-900 px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              setIsBasketOpen(true);
            }}
            className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 whitespace-nowrap"
          >
            {lang === "bn" ? "ঝুড়ি দেখুন" : "Open Basket"}
          </button>
        </div>
      )}

      <ProductDetailModal
        listing={activeListing}
        onClose={() => setActiveListing(null)}
        onAddToBasket={addToBasket}
      />

      <BasketDrawer />
    </div>
  );
}
