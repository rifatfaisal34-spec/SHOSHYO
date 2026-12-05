"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Sprout,
  ShieldCheck,
  Layers,
  Wrench,
  Wheat,
} from "lucide-react";
import heroHarvestImg from "@/src/assets/images/bd_hero_vegetable_haat_1796478148977.jpg";
import {
  HARVEST_CATEGORIES,
  type MarketplaceListing,
} from "@/lib/marketplace-data";
import { CATEGORY_LABELS, LISTING_BN, UI_TEXT } from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { BasketDrawer } from "./BasketDrawer";

type SortOption = "featured" | "price-asc" | "price-desc" | "stock-desc";
type HarvestSubFilter = "All" | "Fresh Produce" | "Grains & Pulses";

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

  const [harvestSubFilter, setHarvestSubFilter] =
    useState<HarvestSubFilter>("All");
  const [pilotOnly, setPilotOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeListing, setActiveListing] =
    useState<MarketplaceListing | null>(null);

  const boguraListingsCount = useMemo(
    () => listings.filter((l) => l.upazila === "Bogura Sadar").length,
    [listings]
  );

  const departmentCounts = useMemo(() => {
    return {
      harvests: listings.filter((l) => HARVEST_CATEGORIES.includes(l.category))
        .length,
      seeds: listings.filter((l) => l.category === "Seeds & Seedlings").length,
      pesticides: listings.filter(
        (l) => l.category === "Pesticides & Crop Protection"
      ).length,
      fertilizers: listings.filter(
        (l) => l.category === "Fertilizers & Soil Nutrition"
      ).length,
      equipment: listings.filter((l) => l.category === "Farming Equipment")
        .length,
    };
  }, [listings]);

  const harvestLots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = listings.filter((item) => {
      if (!HARVEST_CATEGORIES.includes(item.category)) return false;
      if (harvestSubFilter !== "All" && item.category !== harvestSubFilter) {
        return false;
      }
      if (pilotOnly && item.upazila !== "Bogura Sadar") return false;
      if (!q) return true;
      const bnItem = LISTING_BN[item.id];
      const catBn = CATEGORY_LABELS[item.category]?.bn || "";
      return (
        item.title.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.originRegion.toLowerCase().includes(q) ||
        item.upazila.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (bnItem && bnItem.title.toLowerCase().includes(q)) ||
        catBn.toLowerCase().includes(q)
      );
    });
    return sortListings(filtered, sortBy);
  }, [listings, harvestSubFilter, pilotOnly, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main id="top">
        {/* Section 1: Storefront Hero Split */}
        <section className="border-b border-zinc-200/80">
          <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-widest text-[#1B4332]">
                  {t.hero.kicker}
                </p>
                <h1 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-zinc-900 [text-wrap:balance]">
                  {t.hero.title}
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#harvests"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1B4332] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/inputs"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                  </Link>
                  <Link
                    href="/sell"
                    className="inline-flex min-h-11 items-center px-3 py-3 text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline whitespace-nowrap shrink-0"
                  >
                    {t.nav.sell}
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-[#ECEAE3] lg:col-span-6 lg:min-h-[420px]">
                <Image
                  src={heroHarvestImg}
                  alt="Bangladeshi farmers sorting brinjal, country beans, cauliflower, and bottle gourds in woven bamboo baskets in rural Bogura"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Full-width 4-column transparent market summary strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 md:grid-cols-4">
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  {boguraListingsCount} / 10
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat1Label}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  3.5%–5.0%
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat2Label}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  {t.hero.stat3Value}
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat3Label}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  {pilotTransactions.length} {t.hero.stat4Suffix}
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  {t.hero.stat4Label}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Dedicated Departments Gateway (Routes to Separate Tabs/Pages) */}
        <section
          aria-label="Agricultural Departments"
          className="border-b border-zinc-200/80 bg-[#F3F1EB]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                {lang === "bn"
                  ? "আলাদা আলাদা বিভাগ ও ট্যাব"
                  : "Browse Dedicated Tabs & Solutions"}
              </p>
              <Link
                href="/inputs"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:underline"
              >
                <span>
                  {lang === "bn"
                    ? "সব কৃষি উপকরণ ট্যাব দেখুন"
                    : "Open Farm Inputs Hub"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              <a
                href="#harvests"
                className="flex flex-col justify-between rounded-xl border border-[#1B4332]/40 bg-white p-4 transition-colors hover:border-[#1B4332]"
              >
                <div className="flex items-center justify-between text-[#1B4332]">
                  <Wheat className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {departmentCounts.harvests}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-zinc-900">
                    {t.marketplace.jumpHarvests}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {lang === "bn" ? "কৃষকের ফসল" : "What farmers sell"}
                  </div>
                </div>
              </a>

              <Link
                href="/inputs?tab=seeds"
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-[#1B4332]"
              >
                <div className="flex items-center justify-between text-[#1B4332]">
                  <Sprout className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {departmentCounts.seeds}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-zinc-900">
                    {t.marketplace.jumpSeeds}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {lang === "bn" ? "আলাদা ট্যাব →" : "Dedicated tab →"}
                  </div>
                </div>
              </Link>

              <Link
                href="/inputs?tab=pesticides"
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-[#1B4332]"
              >
                <div className="flex items-center justify-between text-[#1B4332]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {departmentCounts.pesticides}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-zinc-900">
                    {t.marketplace.jumpPesticides}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {lang === "bn" ? "আলাদা ট্যাব →" : "Dedicated tab →"}
                  </div>
                </div>
              </Link>

              <Link
                href="/inputs?tab=fertilizers"
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-[#1B4332]"
              >
                <div className="flex items-center justify-between text-[#1B4332]">
                  <Layers className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {departmentCounts.fertilizers}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-zinc-900">
                    {t.marketplace.jumpFertilizers}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {lang === "bn" ? "আলাদা ট্যাব →" : "Dedicated tab →"}
                  </div>
                </div>
              </Link>

              <Link
                href="/inputs?tab=equipment"
                className="col-span-2 flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-[#1B4332] sm:col-span-1"
              >
                <div className="flex items-center justify-between text-[#1B4332]">
                  <Wrench className="h-4 w-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {departmentCounts.equipment}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-zinc-900">
                    {t.marketplace.jumpEquipment}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {lang === "bn" ? "আলাদা ট্যাব →" : "Dedicated tab →"}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 3: Farmer Harvests Catalog Only (What Farmers Sell) */}
        <section
          id="harvests"
          className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1B4332]">
                {t.marketplace.harvestSectionTag}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                {t.marketplace.harvestSectionTitle}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
                {t.marketplace.harvestSectionSub}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPilotOnly((v) => !v)}
              className={`self-start rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 md:self-auto ${
                pilotOnly
                  ? "border-[#1B4332] bg-[#1B4332] text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
            >
              {pilotOnly
                ? t.marketplace.pilotFilterActive
                : t.marketplace.pilotFilterIdle}
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter farmer harvests"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F0EEE8] p-1"
            >
              {(
                ["All", "Fresh Produce", "Grains & Pulses"] as HarvestSubFilter[]
              ).map((sub) => {
                const active = harvestSubFilter === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHarvestSubFilter(sub)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {sub === "All"
                      ? t.marketplace.allHarvests
                      : CATEGORY_LABELS[sub]?.[lang] || sub}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "সবজি, চাল, ফল বা উপজেলা খুঁজুন"
                      : "Search vegetables, rice, or upazila"
                  }
                  aria-label="Search harvests"
                  className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <select
                aria-label="Sort farmer harvests"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none"
              >
                <option value="featured">{t.marketplace.sortFeatured}</option>
                <option value="price-asc">{t.marketplace.sortLow}</option>
                <option value="price-desc">{t.marketplace.sortHigh}</option>
                <option value="stock-desc">{t.marketplace.sortStock}</option>
              </select>
            </div>
          </div>

          {harvestLots.length === 0 ? (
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
                  setHarvestSubFilter("All");
                  setPilotOnly(false);
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400"
              >
                {t.marketplace.resetFilters}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {harvestLots.map((listing) => (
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

        {/* Section 4: Simplified Business Value Proposition & Ecosystem Links */}
        <section
          id="network"
          className="border-t border-zinc-200/80 bg-[#F3F1EB]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900">
                  {t.valueProp.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/advisory"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0"
                >
                  <span>{t.valueProp.ctaAdvisory}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/pilot"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0"
                >
                  <span>{t.valueProp.ctaPilot}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 md:grid-cols-3">
              <div>
                <div className="font-mono text-xs text-zinc-500">
                  {t.valueProp.p1Tag}
                </div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">
                  {t.valueProp.p1Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.p1Body}
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-zinc-500">
                  {t.valueProp.p2Tag}
                </div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">
                  {t.valueProp.p2Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.valueProp.p2Body}
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-zinc-500">
                  {t.valueProp.p3Tag}
                </div>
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

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-zinc-900">
              {t.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.copyright}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-zinc-900">
              {t.marketplace.jumpHarvests}
            </Link>
            <Link href="/inputs?tab=seeds" className="hover:text-zinc-900">
              {t.marketplace.jumpSeeds}
            </Link>
            <Link href="/inputs?tab=pesticides" className="hover:text-zinc-900">
              {t.marketplace.jumpPesticides}
            </Link>
            <Link
              href="/inputs?tab=fertilizers"
              className="hover:text-zinc-900"
            >
              {t.marketplace.jumpFertilizers}
            </Link>
            <Link href="/inputs?tab=equipment" className="hover:text-zinc-900">
              {t.marketplace.jumpEquipment}
            </Link>
            <Link href="/sell" className="hover:text-zinc-900">
              {t.nav.sell}
            </Link>
            <Link href="/prices" className="hover:text-zinc-900">
              {t.nav.prices}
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
