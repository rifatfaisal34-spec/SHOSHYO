"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Plus,
  Check,
  Sprout,
  ShieldCheck,
  Layers,
  Wrench,
  Wheat,
} from "lucide-react";
import heroHarvestImg from "@/src/assets/images/bd_hero_vegetable_haat_1796478148977.jpg";
import {
  BUYER_DEMAND_REQUESTS,
  HARVEST_CATEGORIES,
  INPUT_CATEGORIES,
  MARKET_RATES,
  type BuyerDemandRequest,
  type Category,
  type MarketplaceListing,
  type SellerRole,
  formatBdt,
} from "@/lib/marketplace-data";
import {
  BUYER_DEMAND_BN,
  CATEGORY_LABELS,
  LISTING_BN,
  MARKET_RATES_BN,
  UI_TEXT,
} from "@/lib/i18n";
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
    addListing,
    addToBasket,
    setIsBasketOpen,
    toastMessage,
    dismissToast,
    pilotTransactions,
  } = useMarketplace();

  const t = UI_TEXT[lang];

  const [tradeDirection, setTradeDirection] = useState<
    "all" | "produce" | "inputs"
  >("all");
  const [harvestSubFilter, setHarvestSubFilter] =
    useState<HarvestSubFilter>("All");
  const [ratesTab, setRatesTab] = useState<"rates" | "demand">("rates");
  const [pilotOnly, setPilotOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeListing, setActiveListing] =
    useState<MarketplaceListing | null>(null);

  // Publish new lot form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("Fresh Produce");
  const [newSellerName, setNewSellerName] = useState("");
  const [newSellerRole, setNewSellerRole] = useState<SellerRole>("Farmer");
  const [newUpazila, setNewUpazila] = useState("Bogura Sadar");
  const [newUnit, setNewUnit] = useState("kg");
  const [newFarmGatePrice, setNewFarmGatePrice] = useState("");
  const [newStockQty, setNewStockQty] = useState("");
  const [publishNotice, setPublishNotice] = useState<string | null>(null);

  const boguraListingsCount = useMemo(
    () => listings.filter((l) => l.upazila === "Bogura Sadar").length,
    [listings]
  );

  // Apply global search + pilot filter + sort once, then partition into dedicated sections
  const scopedListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = listings.filter((item) => {
      if (pilotOnly && item.upazila !== "Bogura Sadar") return false;
      if (!q) return true;
      const bnItem = LISTING_BN[item.id];
      const catLabelBn = CATEGORY_LABELS[item.category]?.bn || "";
      return (
        item.title.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.originRegion.toLowerCase().includes(q) ||
        item.upazila.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (bnItem && bnItem.title.toLowerCase().includes(q)) ||
        catLabelBn.toLowerCase().includes(q)
      );
    });
    return sortListings(filtered, sortBy);
  }, [listings, pilotOnly, searchQuery, sortBy]);

  const harvestLots = useMemo(() => {
    const base = scopedListings.filter((l) =>
      HARVEST_CATEGORIES.includes(l.category)
    );
    if (harvestSubFilter === "All") return base;
    return base.filter((l) => l.category === harvestSubFilter);
  }, [scopedListings, harvestSubFilter]);

  const seedLots = useMemo(
    () => scopedListings.filter((l) => l.category === "Seeds & Seedlings"),
    [scopedListings]
  );
  const pesticideLots = useMemo(
    () =>
      scopedListings.filter(
        (l) => l.category === "Pesticides & Crop Protection"
      ),
    [scopedListings]
  );
  const fertilizerLots = useMemo(
    () =>
      scopedListings.filter(
        (l) => l.category === "Fertilizers & Soil Nutrition"
      ),
    [scopedListings]
  );
  const equipmentLots = useMemo(
    () => scopedListings.filter((l) => l.category === "Farming Equipment"),
    [scopedListings]
  );

  const showHarvestsSection = tradeDirection !== "inputs";
  const showInputsSection = tradeDirection !== "produce";

  const visibleCount =
    (showHarvestsSection ? harvestLots.length : 0) +
    (showInputsSection
      ? seedLots.length +
        pesticideLots.length +
        fertilizerLots.length +
        equipmentLots.length
      : 0);

  const handleCategoryChange = (cat: Category) => {
    setNewCategory(cat);
    if (INPUT_CATEGORIES.includes(cat)) {
      setNewSellerRole("Input Supplier");
    } else {
      setNewSellerRole("Farmer");
    }
  };

  const handlePrefillFromDemand = (req: BuyerDemandRequest) => {
    setNewTitle(req.cropRequested);
    setNewCategory(req.category);
    setNewSellerRole("Farmer");
    setNewUpazila(req.deliveryUpazila);
    setNewUnit(req.unit);
    setNewFarmGatePrice(String(req.targetFarmGateBdt));
    setPublishNotice(
      lang === "bn"
        ? `${req.buyerName} (${req.quantityNeeded})-এর জন্য তথ্য পূরণ করা হয়েছে। প্রকাশ করতে খামারের নাম ও মজুদ লিখুন।`
        : `Pre-filled offer for ${req.buyerName} (${req.quantityNeeded}). Enter your farm name and stock to publish.`
    );
    const sellEl = document.getElementById("sell");
    sellEl?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePublishListing = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newFarmGatePrice);
    const parsedStock = Number(newStockQty);
    if (
      !newTitle.trim() ||
      !newSellerName.trim() ||
      !newUpazila.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0 ||
      !Number.isFinite(parsedStock) ||
      parsedStock <= 0
    ) {
      setPublishNotice(
        lang === "bn"
          ? "শিরোনাম, বিক্রেতা, উপজেলা, খামার-দর এবং মজুদ পরিমাণ লিখুন।"
          : "Please fill in title, seller, upazila, farm-gate price, and stock."
      );
      return;
    }

    const logisticsFee = Math.max(4, Math.round(parsedPrice * 0.06));
    const retailBenchmark = Math.round(parsedPrice * 1.38);
    const upazilaTrimmed = newUpazila.trim();
    const regionLabel = upazilaTrimmed.toLowerCase().includes("bogura")
      ? "Bogura, Rajshahi"
      : `${upazilaTrimmed} Corridor`;

    const visualMap: Partial<Record<Category, MarketplaceListing["visualKind"]>> =
      {
        "Seeds & Seedlings": "seeds",
        "Pesticides & Crop Protection": "pesticide",
        "Fertilizers & Soil Nutrition": "fertilizer",
        "Farming Equipment": "equipment",
      };

    const created: MarketplaceListing = {
      id: `lot-custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      sellerName: newSellerName.trim(),
      sellerRole: newSellerRole,
      originRegion: regionLabel,
      upazila: upazilaTrimmed,
      unit: newUnit.trim() || "kg",
      unitWeightKg: 1,
      farmGatePriceBdt: Math.round(parsedPrice),
      platformLogisticsBdt: logisticsFee,
      retailBenchmarkBdt: retailBenchmark,
      stockQty: Math.round(parsedStock),
      gradeLabel: "Grade A · Scale Checked",
      harvestOrBatchNote: "Newly listed direct lot",
      description: `Direct ${newCategory.toLowerCase()} lot published by ${newSellerName.trim()} from ${upazilaTrimmed}, ${regionLabel} with bKash-on-pickup settlement and transparent tiered commission.`,
      visualKind: visualMap[newCategory],
      bulkTiers: [
        { minQty: 1, label: "Standard Lot", discountPercent: 0 },
        { minQty: 10, label: "Retailer Lot (10+)", discountPercent: 6 },
        { minQty: 50, label: "Wholesale Lot (50+)", discountPercent: 11 },
      ],
    };

    addListing(created);
    setTradeDirection("all");
    setHarvestSubFilter("All");
    setPilotOnly(false);
    setSearchQuery("");
    setNewTitle("");
    setNewSellerName("");
    setNewFarmGatePrice("");
    setNewStockQty("");
    setPublishNotice(
      lang === "bn"
        ? `"${created.title}" (${created.upazila}) লাইভ মার্কেটপ্লেসে প্রকাশিত হয়েছে।`
        : `Published "${created.title}" in ${created.upazila} to the live marketplace.`
    );
  };

  const resetAllFilters = () => {
    setTradeDirection("all");
    setHarvestSubFilter("All");
    setPilotOnly(false);
    setSearchQuery("");
  };

  const inputSubsections = [
    {
      id: "seeds",
      title: t.marketplace.seedsTitle,
      subtitle: t.marketplace.seedsSub,
      items: seedLots,
      icon: <Sprout className="h-5 w-5 text-[#1B4332]" strokeWidth={1.75} />,
    },
    {
      id: "pesticides",
      title: t.marketplace.pesticidesTitle,
      subtitle: t.marketplace.pesticidesSub,
      items: pesticideLots,
      icon: (
        <ShieldCheck className="h-5 w-5 text-[#1B4332]" strokeWidth={1.75} />
      ),
    },
    {
      id: "fertilizers",
      title: t.marketplace.fertilizersTitle,
      subtitle: t.marketplace.fertilizersSub,
      items: fertilizerLots,
      icon: <Layers className="h-5 w-5 text-[#1B4332]" strokeWidth={1.75} />,
    },
    {
      id: "equipment",
      title: t.marketplace.equipmentTitle,
      subtitle: t.marketplace.equipmentSub,
      items: equipmentLots,
      icon: <Wrench className="h-5 w-5 text-[#1B4332]" strokeWidth={1.75} />,
    },
  ];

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
                  <a
                    href="#inputs"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                  </a>
                  <Link
                    href="/pilot"
                    className="inline-flex min-h-11 items-center px-3 py-3 text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline whitespace-nowrap shrink-0"
                  >
                    {t.hero.ctaPilot}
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

        {/* Section 2: Quick Section Navigation & Global Filter Bar */}
        <section
          id="marketplace"
          aria-label="Marketplace Directory and Filters"
          className="border-b border-zinc-200/80 bg-[#F3F1EB]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                  {t.marketplace.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-zinc-600">
                  {t.marketplace.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTradeDirection("all")}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tradeDirection === "all"
                      ? "border-[#1B4332] bg-[#1B4332] text-white"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {t.marketplace.dirAll}
                </button>
                <button
                  type="button"
                  onClick={() => setTradeDirection("produce")}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tradeDirection === "produce"
                      ? "border-[#1B4332] bg-[#1B4332] text-white"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {t.marketplace.dirProduce}
                </button>
                <button
                  type="button"
                  onClick={() => setTradeDirection("inputs")}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tradeDirection === "inputs"
                      ? "border-[#1B4332] bg-[#1B4332] text-white"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {t.marketplace.dirInputs}
                </button>
              </div>
            </div>

            {/* Quick Section Jump Strip + Search & Pilot Scope Controls */}
            <div className="mt-5 flex flex-col gap-4 border-t border-zinc-200/90 pt-5 lg:flex-row lg:items-center lg:justify-between">
              <nav
                aria-label="Catalog sections"
                className="flex flex-wrap items-center gap-2"
              >
                <a
                  href="#harvests"
                  onClick={() => {
                    if (tradeDirection === "inputs") setTradeDirection("all");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
                >
                  <span>{t.marketplace.jumpHarvests}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({harvestLots.length})
                  </span>
                </a>
                <a
                  href="#seeds"
                  onClick={() => {
                    if (tradeDirection === "produce") setTradeDirection("all");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
                >
                  <span>{t.marketplace.jumpSeeds}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({seedLots.length})
                  </span>
                </a>
                <a
                  href="#pesticides"
                  onClick={() => {
                    if (tradeDirection === "produce") setTradeDirection("all");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
                >
                  <span>{t.marketplace.jumpPesticides}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({pesticideLots.length})
                  </span>
                </a>
                <a
                  href="#fertilizers"
                  onClick={() => {
                    if (tradeDirection === "produce") setTradeDirection("all");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
                >
                  <span>{t.marketplace.jumpFertilizers}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({fertilizerLots.length})
                  </span>
                </a>
                <a
                  href="#equipment"
                  onClick={() => {
                    if (tradeDirection === "produce") setTradeDirection("all");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap"
                >
                  <span>{t.marketplace.jumpEquipment}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    ({equipmentLots.length})
                  </span>
                </a>
                <a
                  href="#sell"
                  className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-[#1B4332] transition-colors hover:border-[#1B4332] whitespace-nowrap"
                >
                  {t.marketplace.jumpSell}
                </a>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative min-w-[220px] flex-1 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.marketplace.searchPlaceholder}
                    aria-label="Search marketplace"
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
                  aria-label="Sort listings"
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
          </div>
        </section>

        {/* Global Empty Filter Fallback */}
        {visibleCount === 0 && (
          <section className="mx-auto max-w-[1200px] px-6 py-12">
            <div className="rounded-xl border border-zinc-200 bg-white px-6 py-14 text-center">
              <p className="font-[family-name:var(--font-display)] text-lg font-medium text-zinc-900">
                {t.marketplace.emptyTitle}
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                {t.marketplace.emptySubtitle}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400"
              >
                {t.marketplace.resetFilters}
              </button>
            </div>
          </section>
        )}

        {/* PART 1: WHAT FARMERS SELL — Fresh Produce, Grains & Orchard Harvests */}
        {showHarvestsSection && harvestLots.length > 0 && (
          <section
            id="harvests"
            className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1B4332]">
                  <Wheat className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.marketplace.harvestSectionTag}</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                  {t.marketplace.harvestSectionTitle}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
                  {t.marketplace.harvestSectionSub}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter farmer harvests"
                className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#F0EEE8] p-1 md:self-auto"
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
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
            </div>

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
          </section>
        )}

        {/* PART 2: WHAT FARMERS BUY — Dedicated Inputs & Agricultural Solutions */}
        {showInputsSection &&
          (seedLots.length > 0 ||
            pesticideLots.length > 0 ||
            fertilizerLots.length > 0 ||
            equipmentLots.length > 0) && (
            <section
              id="inputs"
              className="border-t border-zinc-200/80 bg-[#F7F5EF]"
            >
              {/* Inputs Section Intro Banner */}
              <div className="border-b border-zinc-200/80 bg-[#F0EEE7]">
                <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#1B4332]">
                      {t.marketplace.inputsBandTag}
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                      {t.marketplace.inputsBandTitle}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {t.marketplace.inputsBandSub}
                    </p>
                  </div>

                  <Link
                    href="/advisory"
                    className="inline-flex min-h-10 items-center gap-2 self-start rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0 md:self-auto"
                  >
                    <span>{t.marketplace.advisoryBannerBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Four Dedicated Agricultural Solution Subsections */}
              <div className="mx-auto max-w-[1200px] divide-y divide-zinc-200/80 px-6">
                {inputSubsections.map((section) => {
                  if (section.items.length === 0) return null;
                  return (
                    <div
                      key={section.id}
                      id={section.id}
                      className="py-12 lg:py-14"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div className="flex items-start gap-3.5">
                          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-300/80 bg-white">
                            {section.icon}
                          </div>
                          <div>
                            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                              {section.title}
                            </h3>
                            <p className="mt-1 text-sm text-zinc-600">
                              {section.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-zinc-500 whitespace-nowrap">
                          {section.items.length}{" "}
                          {lang === "bn" ? "টি পণ্য" : "verified lots"}
                        </span>
                      </div>

                      <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {section.items.map((listing) => (
                          <ProductCard
                            key={listing.id}
                            listing={listing}
                            onSelect={(item) => setActiveListing(item)}
                            onQuickAdd={(item) => addToBasket(item, 1)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        {/* PART 3: Transparent Market Rates & Direct Lot Publisher */}
        <section className="border-t border-zinc-200/80 bg-[#F3F1EB]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-12 lg:py-16">
            {/* Transparent Price Index & Buyer Demand Requests */}
            <div id="rates" className="lg:col-span-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900">
                    {ratesTab === "rates"
                      ? t.ratesAndSell.ratesTitle
                      : t.ratesAndSell.demandTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-600">
                    {ratesTab === "rates"
                      ? t.ratesAndSell.ratesSub
                      : t.ratesAndSell.demandSub}
                  </p>
                </div>

                <div className="flex items-center gap-1 self-start rounded-lg border border-zinc-200 bg-white p-1 sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setRatesTab("rates")}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      ratesTab === "rates"
                        ? "bg-[#1B4332] text-white"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {t.ratesAndSell.tabRates}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRatesTab("demand")}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      ratesTab === "demand"
                        ? "bg-[#1B4332] text-white"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {t.ratesAndSell.tabDemand} ({BUYER_DEMAND_REQUESTS.length})
                  </button>
                </div>
              </div>

              {ratesTab === "rates" ? (
                <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAF9F6] text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        <th className="px-4 py-3">
                          {t.ratesAndSell.colCommodity}
                        </th>
                        <th className="px-4 py-3 text-right">
                          {t.ratesAndSell.colFarmGate}
                        </th>
                        <th className="px-4 py-3 text-right">
                          {t.ratesAndSell.colWholesale}
                        </th>
                        <th className="px-4 py-3 text-right">
                          {t.ratesAndSell.colRetail}
                        </th>
                        <th className="px-4 py-3">
                          {t.ratesAndSell.colSupply}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {MARKET_RATES.map((row) => {
                        const bnRow =
                          lang === "bn" ? MARKET_RATES_BN[row.id] : undefined;
                        return (
                          <tr key={row.id} className="hover:bg-[#FAF9F6]/70">
                            <td className="px-4 py-3.5">
                              <div className="font-medium text-zinc-900">
                                {bnRow ? bnRow.commodity : row.commodity}
                              </div>
                              <div className="text-xs text-zinc-500">
                                {bnRow ? bnRow.grade : row.grade} ·{" "}
                                {bnRow ? bnRow.origin : row.origin} ·{" "}
                                {lang === "bn"
                                  ? `প্রতি ${bnRow ? bnRow.unit : row.unit}`
                                  : `per ${row.unit}`}
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold tabular-nums text-[#1B4332]">
                              {formatBdt(row.farmGateBdt)}
                            </td>
                            <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-zinc-800">
                              {formatBdt(row.wholesaleBdt)}
                            </td>
                            <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-zinc-500">
                              {formatBdt(row.retailBdt)}
                            </td>
                            <td className="px-4 py-3.5 text-xs text-zinc-600">
                              {bnRow ? bnRow.supplyState : row.supplyState}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="flex items-center justify-between border-t border-zinc-200 bg-[#FAF9F6] px-4 py-3 text-xs">
                    <span className="text-zinc-500">
                      {lang === "bn"
                        ? "যশোর–ঢাকা, ডিএএম ও বিবিএস সম্পূর্ণ ১৩-কলাম বিশ্লেষণ দেখুন"
                        : "Explore Jashore–Dhaka, DAM, & BBS 13-column analysis"}
                    </span>
                    <Link
                      href="/prices"
                      className="inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline whitespace-nowrap"
                    >
                      <span>{t.nav.prices}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  {BUYER_DEMAND_REQUESTS.map((req) => {
                    const bnReq =
                      lang === "bn" ? BUYER_DEMAND_BN[req.id] : undefined;
                    return (
                      <div
                        key={req.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="text-xs text-zinc-500">
                            {bnReq ? bnReq.buyerName : req.buyerName} ·{" "}
                            {bnReq ? bnReq.buyerRole : req.buyerRole} ·{" "}
                            {bnReq
                              ? bnReq.deliveryUpazila
                              : req.deliveryUpazila}
                          </div>
                          <div className="mt-1 text-base font-semibold text-zinc-900">
                            {bnReq ? bnReq.cropRequested : req.cropRequested}
                          </div>
                          <div className="mt-1 font-mono text-xs tabular-nums text-zinc-600">
                            {bnReq ? bnReq.quantityNeeded : req.quantityNeeded}{" "}
                            ·{" "}
                            <span className="font-semibold text-[#1B4332]">
                              {formatBdt(req.targetFarmGateBdt)} /{" "}
                              {bnReq ? bnReq.unit : req.unit}
                            </span>{" "}
                            · {bnReq ? bnReq.pickupWindow : req.pickupWindow}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handlePrefillFromDemand(req)}
                          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white whitespace-nowrap shrink-0"
                        >
                          {t.ratesAndSell.offerHarvest}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Publish a Direct Lot Form */}
            <div id="sell" className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900">
                  {t.ratesAndSell.sellTitle}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {t.ratesAndSell.sellSub}
                </p>

                <form
                  onSubmit={handlePublishListing}
                  className="mt-5 space-y-3.5"
                >
                  <div>
                    <label
                      htmlFor="lot-title"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {t.ratesAndSell.lotTitleLabel}
                    </label>
                    <input
                      id="lot-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder={t.ratesAndSell.lotTitlePlaceholder}
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lot-category"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.categoryLabel}
                      </label>
                      <select
                        id="lot-category"
                        value={newCategory}
                        onChange={(e) =>
                          handleCategoryChange(e.target.value as Category)
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      >
                        <optgroup
                          label={
                            lang === "bn"
                              ? "কৃষকের ফসল (বিক্রয়ের জন্য)"
                              : "Farmer Harvests (For Sale)"
                          }
                        >
                          <option value="Fresh Produce">
                            {CATEGORY_LABELS["Fresh Produce"][lang]}
                          </option>
                          <option value="Grains & Pulses">
                            {CATEGORY_LABELS["Grains & Pulses"][lang]}
                          </option>
                        </optgroup>
                        <optgroup
                          label={
                            lang === "bn"
                              ? "কৃষি উপকরণ ও যন্ত্রপাতি"
                              : "Farm Inputs & Equipment"
                          }
                        >
                          <option value="Seeds & Seedlings">
                            {CATEGORY_LABELS["Seeds & Seedlings"][lang]}
                          </option>
                          <option value="Pesticides & Crop Protection">
                            {
                              CATEGORY_LABELS["Pesticides & Crop Protection"][
                                lang
                              ]
                            }
                          </option>
                          <option value="Fertilizers & Soil Nutrition">
                            {
                              CATEGORY_LABELS["Fertilizers & Soil Nutrition"][
                                lang
                              ]
                            }
                          </option>
                          <option value="Farming Equipment">
                            {CATEGORY_LABELS["Farming Equipment"][lang]}
                          </option>
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lot-role"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.roleLabel}
                      </label>
                      <select
                        id="lot-role"
                        value={newSellerRole}
                        onChange={(e) =>
                          setNewSellerRole(e.target.value as SellerRole)
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      >
                        <option value="Farmer">{t.marketplace.farmers}</option>
                        <option value="Input Supplier">
                          {t.marketplace.suppliers}
                        </option>
                        <option value="Retail Cooperative">
                          {t.marketplace.coops}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lot-seller"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.sellerNameLabel}
                      </label>
                      <input
                        id="lot-seller"
                        type="text"
                        value={newSellerName}
                        onChange={(e) => setNewSellerName(e.target.value)}
                        placeholder={t.ratesAndSell.sellerNamePlaceholder}
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lot-upazila"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.upazilaLabel}
                      </label>
                      <input
                        id="lot-upazila"
                        type="text"
                        value={newUpazila}
                        onChange={(e) => setNewUpazila(e.target.value)}
                        placeholder="Bogura Sadar"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="lot-unit"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.unitLabel}
                      </label>
                      <input
                        id="lot-unit"
                        type="text"
                        value={newUnit}
                        onChange={(e) => setNewUnit(e.target.value)}
                        placeholder="kg"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lot-price"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.priceLabel}
                      </label>
                      <input
                        id="lot-price"
                        type="number"
                        min="1"
                        value={newFarmGatePrice}
                        onChange={(e) => setNewFarmGatePrice(e.target.value)}
                        placeholder="55"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lot-stock"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.ratesAndSell.stockLabel}
                      </label>
                      <input
                        id="lot-stock"
                        type="number"
                        min="1"
                        value={newStockQty}
                        onChange={(e) => setNewStockQty(e.target.value)}
                        placeholder="200"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {publishNotice && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-[#1B4332]">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{publishNotice}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{t.ratesAndSell.publishBtn}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* PART 4: Simplified Business Value Proposition & Ecosystem Links */}
        <section
          id="network"
          className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
        >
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
            <a href="#harvests" className="hover:text-zinc-900">
              {t.marketplace.jumpHarvests}
            </a>
            <a href="#seeds" className="hover:text-zinc-900">
              {t.marketplace.jumpSeeds}
            </a>
            <a href="#pesticides" className="hover:text-zinc-900">
              {t.marketplace.jumpPesticides}
            </a>
            <a href="#fertilizers" className="hover:text-zinc-900">
              {t.marketplace.jumpFertilizers}
            </a>
            <a href="#equipment" className="hover:text-zinc-900">
              {t.marketplace.jumpEquipment}
            </a>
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
