"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  ArrowLeft,
  Sprout,
  ShieldCheck,
  Layers,
  Wrench,
} from "lucide-react";
import {
  type Category,
  type MarketplaceListing,
  INPUT_CATEGORIES,
} from "@/lib/marketplace-data";
import { CATEGORY_LABELS, LISTING_BN, UI_TEXT } from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { BasketDrawer } from "./BasketDrawer";

type InputTabKey = "seeds" | "pesticides" | "fertilizers" | "equipment";
type SortOption = "featured" | "price-asc" | "price-desc" | "stock-desc";

const TAB_TO_CATEGORY: Record<InputTabKey, Category> = {
  seeds: "Seeds & Seedlings",
  pesticides: "Pesticides & Crop Protection",
  fertilizers: "Fertilizers & Soil Nutrition",
  equipment: "Farming Equipment",
};

function isValidInputTab(value: string | null): value is InputTabKey {
  return (
    value === "seeds" ||
    value === "pesticides" ||
    value === "fertilizers" ||
    value === "equipment"
  );
}

export function FarmInputsView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    lang,
    listings,
    addToBasket,
    setIsBasketOpen,
    toastMessage,
    dismissToast,
  } = useMarketplace();

  const t = UI_TEXT[lang];
  const initialParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<InputTabKey>(
    isValidInputTab(initialParam) ? initialParam : "seeds"
  );
  const [pilotOnly, setPilotOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeListing, setActiveListing] =
    useState<MarketplaceListing | null>(null);

  useEffect(() => {
    const param = searchParams.get("tab");
    if (isValidInputTab(param)) {
      setActiveTab(param);
    }
  }, [searchParams]);

  const handleTabChange = (tab: InputTabKey) => {
    setActiveTab(tab);
    router.replace(`/inputs?tab=${tab}`, { scroll: false });
  };

  const tabMeta: Array<{
    key: InputTabKey;
    category: Category;
    shortLabel: string;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }> = [
    {
      key: "seeds",
      category: "Seeds & Seedlings",
      shortLabel: t.marketplace.jumpSeeds,
      title: t.marketplace.seedsTitle,
      subtitle: t.marketplace.seedsSub,
      icon: <Sprout className="h-4 w-4" strokeWidth={1.75} />,
    },
    {
      key: "pesticides",
      category: "Pesticides & Crop Protection",
      shortLabel: t.marketplace.jumpPesticides,
      title: t.marketplace.pesticidesTitle,
      subtitle: t.marketplace.pesticidesSub,
      icon: <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />,
    },
    {
      key: "fertilizers",
      category: "Fertilizers & Soil Nutrition",
      shortLabel: t.marketplace.jumpFertilizers,
      title: t.marketplace.fertilizersTitle,
      subtitle: t.marketplace.fertilizersSub,
      icon: <Layers className="h-4 w-4" strokeWidth={1.75} />,
    },
    {
      key: "equipment",
      category: "Farming Equipment",
      shortLabel: t.marketplace.jumpEquipment,
      title: t.marketplace.equipmentTitle,
      subtitle: t.marketplace.equipmentSub,
      icon: <Wrench className="h-4 w-4" strokeWidth={1.75} />,
    },
  ];

  // Count matching items per tab under current search/pilot scope
  const countsByTab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const map: Record<InputTabKey, number> = {
      seeds: 0,
      pesticides: 0,
      fertilizers: 0,
      equipment: 0,
    };

    for (const item of listings) {
      if (!INPUT_CATEGORIES.includes(item.category)) continue;
      if (pilotOnly && item.upazila !== "Bogura Sadar") continue;
      if (q) {
        const bnItem = LISTING_BN[item.id];
        const catBn = CATEGORY_LABELS[item.category]?.bn || "";
        const match =
          item.title.toLowerCase().includes(q) ||
          item.sellerName.toLowerCase().includes(q) ||
          item.originRegion.toLowerCase().includes(q) ||
          item.upazila.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (bnItem && bnItem.title.toLowerCase().includes(q)) ||
          catBn.toLowerCase().includes(q);
        if (!match) continue;
      }

      if (item.category === "Seeds & Seedlings") map.seeds += 1;
      else if (item.category === "Pesticides & Crop Protection")
        map.pesticides += 1;
      else if (item.category === "Fertilizers & Soil Nutrition")
        map.fertilizers += 1;
      else if (item.category === "Farming Equipment") map.equipment += 1;
    }
    return map;
  }, [listings, pilotOnly, searchQuery]);

  const activeItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetCategory = TAB_TO_CATEGORY[activeTab];
    const filtered = listings.filter((item) => {
      if (item.category !== targetCategory) return false;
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

    if (sortBy === "price-asc") {
      return [...filtered].sort(
        (a, b) =>
          a.farmGatePriceBdt +
          a.platformLogisticsBdt -
          (b.farmGatePriceBdt + b.platformLogisticsBdt)
      );
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort(
        (a, b) =>
          b.farmGatePriceBdt +
          b.platformLogisticsBdt -
          (a.farmGatePriceBdt + a.platformLogisticsBdt)
      );
    }
    if (sortBy === "stock-desc") {
      return [...filtered].sort((a, b) => b.stockQty - a.stockQty);
    }
    return filtered;
  }, [listings, activeTab, pilotOnly, searchQuery, sortBy]);

  const currentTabInfo =
    tabMeta.find((m) => m.key === activeTab) || tabMeta[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>
                {lang === "bn" ? "হোম ও ফসলের বাজারে ফিরুন" : "Back to Farmer Harvests"}
              </span>
            </Link>
            <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-[#1B4332]">
              {t.marketplace.inputsBandTag}
            </p>
            <h1 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl [text-wrap:balance]">
              {t.marketplace.inputsBandTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {t.marketplace.inputsBandSub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/advisory"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
            >
              <span>{t.marketplace.advisoryBannerBtn}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Dedicated 4-Tab Bar (One Category Displayed Per Tab) */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Agricultural input categories"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F0EEE8] p-1.5"
          >
            {tabMeta.map((tab) => {
              const isSelected = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  <span className={isSelected ? "text-[#1B4332]" : "text-zinc-500"}>
                    {tab.icon}
                  </span>
                  <span>{tab.shortLabel}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({countsByTab[tab.key]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[210px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "বীজ, সার, বালাইনাশক বা যন্ত্র খুঁজুন"
                    : "Search seeds, sprays, or tools"
                }
                aria-label="Search farm inputs"
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setPilotOnly((v) => !v)}
              className={`h-10 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                pilotOnly
                  ? "border-[#1B4332] bg-[#1B4332] text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
            >
              {pilotOnly
                ? t.marketplace.pilotFilterActive
                : t.marketplace.pilotFilterIdle}
            </button>

            <select
              aria-label="Sort farm inputs"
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

        {/* Active Tab Header & Single-Category Grid */}
        <section
          role="tabpanel"
          aria-label={currentTabInfo.title}
          className="mt-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900 sm:text-2xl">
                {currentTabInfo.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                {currentTabInfo.subtitle}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {activeItems.length} {lang === "bn" ? "টি পণ্য" : "items"}
            </span>
          </div>

          {activeItems.length === 0 ? (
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
                  setPilotOnly(false);
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400"
              >
                {t.marketplace.resetFilters}
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {activeItems.map((listing) => (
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
      </main>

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
