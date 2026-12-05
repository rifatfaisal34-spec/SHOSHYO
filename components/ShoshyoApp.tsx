"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Search,
  ShoppingBasket,
  ArrowRight,
  Menu,
  X,
  Plus,
  Check,
} from "lucide-react";
import heroHarvestImg from "@/src/assets/images/hero_agricultural_harvest_1796474339885.jpg";
import {
  INITIAL_LISTINGS,
  MARKET_RATES,
  type Category,
  type CurrencyCode,
  type MarketplaceListing,
  type SellerRole,
  formatCurrency,
} from "@/lib/marketplace-data";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { BasketDrawer, type BasketItem } from "./BasketDrawer";

const CATEGORIES: Array<"All" | Category> = [
  "All",
  "Fresh Produce",
  "Grains & Pulses",
  "Seeds & Inputs",
  "Soil & Nutrition",
];

type SortOption = "featured" | "price-asc" | "price-desc" | "stock-desc";

export function ShoshyoApp() {
  const [listings, setListings] =
    useState<MarketplaceListing[]>(INITIAL_LISTINGS);
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>(
    "All"
  );
  const [selectedRole, setSelectedRole] = useState<"All" | SellerRole>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currency, setCurrency] = useState<CurrencyCode>("BDT");

  const [activeListing, setActiveListing] =
    useState<MarketplaceListing | null>(null);
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Publish new lot form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("Fresh Produce");
  const [newSellerName, setNewSellerName] = useState("");
  const [newSellerRole, setNewSellerRole] = useState<SellerRole>("Farmer");
  const [newRegion, setNewRegion] = useState("");
  const [newUnit, setNewUnit] = useState("kg");
  const [newFarmGatePrice, setNewFarmGatePrice] = useState("");
  const [newStockQty, setNewStockQty] = useState("");
  const [publishNotice, setPublishNotice] = useState<string | null>(null);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = listings.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesRole =
        selectedRole === "All" || item.sellerRole === selectedRole;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.originRegion.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesRole && matchesSearch;
    });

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
  }, [listings, selectedCategory, selectedRole, searchQuery, sortBy]);

  const totalBasketUnits = useMemo(
    () => basketItems.reduce((sum, item) => sum + item.qty, 0),
    [basketItems]
  );

  const handleAddToBasket = (listing: MarketplaceListing, qty = 1) => {
    setBasketItems((prev) => {
      const existing = prev.find((i) => i.listing.id === listing.id);
      if (existing) {
        return prev.map((i) =>
          i.listing.id === listing.id
            ? { ...i, qty: Math.min(listing.stockQty, i.qty + qty) }
            : i
        );
      }
      return [...prev, { listing, qty: Math.min(listing.stockQty, qty) }];
    });
    setToastMessage(`Added ${qty} × ${listing.title} to basket`);
    setTimeout(() => {
      setToastMessage((curr) =>
        curr?.includes(listing.title) ? null : curr
      );
    }, 3200);
  };

  const handleUpdateQty = (listingId: string, nextQty: number) => {
    if (nextQty <= 0) {
      setBasketItems((prev) =>
        prev.filter((i) => i.listing.id !== listingId)
      );
      return;
    }
    setBasketItems((prev) =>
      prev.map((i) =>
        i.listing.id === listingId ? { ...i, qty: nextQty } : i
      )
    );
  };

  const handleRemoveItem = (listingId: string) => {
    setBasketItems((prev) => prev.filter((i) => i.listing.id !== listingId));
  };

  const handlePublishListing = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newFarmGatePrice);
    const parsedStock = Number(newStockQty);
    if (
      !newTitle.trim() ||
      !newSellerName.trim() ||
      !newRegion.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0 ||
      !Number.isFinite(parsedStock) ||
      parsedStock <= 0
    ) {
      setPublishNotice(
        "Please fill in title, seller, district, valid farm-gate price, and stock."
      );
      return;
    }

    const logisticsFee = Math.max(5, Math.round(parsedPrice * 0.08));
    const retailBenchmark = Math.round(parsedPrice * 1.38);

    const created: MarketplaceListing = {
      id: `lot-custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      sellerName: newSellerName.trim(),
      sellerRole: newSellerRole,
      originRegion: newRegion.trim(),
      unit: newUnit.trim() || "kg",
      farmGatePriceBdt: Math.round(parsedPrice),
      platformLogisticsBdt: logisticsFee,
      retailBenchmarkBdt: retailBenchmark,
      stockQty: Math.round(parsedStock),
      harvestOrBatchNote: "Newly listed direct lot",
      description: `Direct ${newCategory.toLowerCase()} lot published by ${newSellerName.trim()} from ${newRegion.trim()} with transparent farm-gate and logistics breakdown.`,
      bulkTiers: [
        { minQty: 1, label: "Standard Lot", discountPercent: 0 },
        { minQty: 10, label: "Retailer Lot (10+)", discountPercent: 6 },
        { minQty: 50, label: "Wholesale Lot (50+)", discountPercent: 12 },
      ],
    };

    setListings((prev) => [created, ...prev]);
    setSelectedCategory("All");
    setSelectedRole("All");
    setSearchQuery("");
    setNewTitle("");
    setNewSellerName("");
    setNewRegion("");
    setNewFarmGatePrice("");
    setNewStockQty("");
    setPublishNotice(`Published "${created.title}" to the live marketplace.`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAF9F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            SHOSHYO
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#marketplace"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Marketplace
            </a>
            <a
              href="#rates"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Market Rates
            </a>
            <a
              href="#sell"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sell Produce
            </a>
            <a
              href="#network"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Direct Network
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsBasketOpen(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
            >
              <ShoppingBasket className="h-4 w-4" />
              <span>Basket</span>
              <span className="font-mono tabular-nums">
                ({totalBasketUnits})
              </span>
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
            <a
              href="#marketplace"
              onClick={() => setIsMobileMenuOpen(false)}
              className="whitespace-nowrap"
            >
              Marketplace
            </a>
            <a
              href="#rates"
              onClick={() => setIsMobileMenuOpen(false)}
              className="whitespace-nowrap"
            >
              Market Rates
            </a>
            <a
              href="#sell"
              onClick={() => setIsMobileMenuOpen(false)}
              className="whitespace-nowrap"
            >
              Sell Produce
            </a>
            <a
              href="#network"
              onClick={() => setIsMobileMenuOpen(false)}
              className="whitespace-nowrap"
            >
              Direct Network
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Section 1: Storefront Hero Split */}
        <section className="border-b border-zinc-200/80">
          <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-widest text-[#1B4332]">
                  Direct Agricultural Exchange
                </p>
                <h1 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-zinc-900 [text-wrap:balance]">
                  Farm inputs and fresh harvests, priced in the open.
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600">
                  SHOSHYO connects growers, seed and soil suppliers, regional
                  retailers, and everyday buyers on one transparent ledger—so
                  every crate shows its farm-gate payout alongside logistics.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#marketplace"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1B4332] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
                  >
                    <span>Browse Marketplace</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#sell"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950 whitespace-nowrap shrink-0"
                  >
                    <span>List Harvest or Input</span>
                  </a>
                </div>
              </div>

              <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-[#ECEAE3] lg:col-span-6 lg:min-h-[420px]">
                <Image
                  src={heroHarvestImg}
                  alt="Farmers packing fresh vegetables and golden rice harvest in woven baskets at sunrise"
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
                  {listings.length} Active Lots
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  Produce &amp; input batches live
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  89% Avg Payout
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  Paid directly to farm-gate
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  6 Districts
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  Bogura, Dinajpur, Gazipur &amp; more
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  24 hr Dispatch
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  Direct crate fulfillment window
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Agricultural Marketplace */}
        <section
          id="marketplace"
          className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                Direct Marketplace Lots
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Inspect farm-gate breakdowns, compare volume tiers, and order
                directly from verified growers and input houses.
              </p>
            </div>

            <div className="flex items-center gap-1 self-start rounded-lg border border-zinc-200 bg-white p-1 md:self-auto">
              <button
                type="button"
                onClick={() => setCurrency("BDT")}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  currency === "BDT"
                    ? "bg-[#1B4332] text-white"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                BDT (৳)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  currency === "USD"
                    ? "bg-[#1B4332] text-white"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Category filter"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F0EEE8] p-1"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search crops, seeds, or districts"
                  aria-label="Search marketplace"
                  className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by seller role"
                value={selectedRole}
                onChange={(e) =>
                  setSelectedRole(e.target.value as "All" | SellerRole)
                }
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none"
              >
                <option value="All">All Sellers</option>
                <option value="Farmer">Farmers</option>
                <option value="Input Supplier">Input Suppliers</option>
                <option value="Retail Cooperative">Retail Cooperatives</option>
              </select>

              <select
                aria-label="Sort listings"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="stock-desc">Highest Available Stock</option>
              </select>
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <div className="mt-10 rounded-xl border border-zinc-200 bg-white px-6 py-14 text-center">
              <p className="font-[family-name:var(--font-display)] text-lg font-medium text-zinc-900">
                No marketplace lots match your current filters
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Try clearing your search term or switching back to all seller
                types.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedRole("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-800 hover:border-zinc-400"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ProductCard
                  key={listing.id}
                  listing={listing}
                  currency={currency}
                  onSelect={(item) => setActiveListing(item)}
                  onQuickAdd={(item) => handleAddToBasket(item, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Transparent Market Rates & Direct Lot Publisher */}
        <section className="border-t border-zinc-200/80 bg-[#F3F1EB]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-12 lg:py-16">
            {/* Transparent Price Index Table */}
            <div id="rates" className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900">
                Transparent Price Index
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Daily benchmark comparison across farm-gate payouts, wholesale
                dispatch, and conventional urban retail.
              </p>

              <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-[#FAF9F6] text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      <th className="px-4 py-3">Commodity</th>
                      <th className="px-4 py-3 text-right">Farm-Gate</th>
                      <th className="px-4 py-3 text-right">Wholesale</th>
                      <th className="px-4 py-3 text-right">Retail</th>
                      <th className="px-4 py-3">Supply</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {MARKET_RATES.map((row) => (
                      <tr key={row.id} className="hover:bg-[#FAF9F6]/70">
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-zinc-900">
                            {row.commodity}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {row.grade} · {row.origin} · per {row.unit}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold tabular-nums text-[#1B4332]">
                          {formatCurrency(row.farmGateBdt, currency)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-zinc-800">
                          {formatCurrency(row.wholesaleBdt, currency)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-zinc-500">
                          {formatCurrency(row.retailBdt, currency)}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-600">
                          {row.supplyState}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Publish a Direct Lot Form */}
            <div id="sell" className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900">
                  List a Harvest or Input Lot
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  Farmers, suppliers, and cooperatives can publish direct stock
                  with open farm-gate pricing.
                </p>

                <form onSubmit={handlePublishListing} className="mt-5 space-y-3.5">
                  <div>
                    <label
                      htmlFor="lot-title"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Produce or Input Title
                    </label>
                    <input
                      id="lot-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Organic Mustard Oil Cake or Red Potatoes"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lot-category"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Category
                      </label>
                      <select
                        id="lot-category"
                        value={newCategory}
                        onChange={(e) =>
                          setNewCategory(e.target.value as Category)
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      >
                        <option value="Fresh Produce">Fresh Produce</option>
                        <option value="Grains & Pulses">Grains &amp; Pulses</option>
                        <option value="Seeds & Inputs">Seeds &amp; Inputs</option>
                        <option value="Soil & Nutrition">
                          Soil &amp; Nutrition
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lot-role"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Seller Role
                      </label>
                      <select
                        id="lot-role"
                        value={newSellerRole}
                        onChange={(e) =>
                          setNewSellerRole(e.target.value as SellerRole)
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      >
                        <option value="Farmer">Farmer</option>
                        <option value="Input Supplier">Input Supplier</option>
                        <option value="Retail Cooperative">
                          Retail Cooperative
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
                        Farm or Supplier Name
                      </label>
                      <input
                        id="lot-seller"
                        type="text"
                        value={newSellerName}
                        onChange={(e) => setNewSellerName(e.target.value)}
                        placeholder="e.g. Rangpur Krishi Samity"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lot-region"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Origin District
                      </label>
                      <input
                        id="lot-region"
                        type="text"
                        value={newRegion}
                        onChange={(e) => setNewRegion(e.target.value)}
                        placeholder="e.g. Rangpur"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="lot-unit"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Unit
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
                        Farm-Gate (BDT)
                      </label>
                      <input
                        id="lot-price"
                        type="number"
                        min="1"
                        value={newFarmGatePrice}
                        onChange={(e) => setNewFarmGatePrice(e.target.value)}
                        placeholder="65"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lot-stock"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Stock Qty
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
                    <span>Publish Lot to Marketplace</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Direct Network Value Chain */}
        <section
          id="network"
          className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16"
        >
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900">
              Four Participants, One Transparent Ledger
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Every transaction on SHOSHYO separates farm-gate value from
              transport and handling, eliminating hidden broker markups.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-mono text-xs text-zinc-500">01.</div>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">
                Farmers &amp; Collectives
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Set your own farm-gate price, list fresh harvest batches by
                grade, and reach urban retailers directly without middlemen.
              </p>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500">02.</div>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">
                Input Suppliers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Distribute germination-tested seeds, organic bio-fertilizers,
                and drip irrigation kits straight to smallholder clusters.
              </p>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500">03.</div>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">
                Regional Retailers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Source verified crates at tiered wholesale breaks with 24-hour
                origin-to-storefront dispatch and clear batch notes.
              </p>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500">04.</div>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">
                Consumers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Buy traceable seasonal produce and staples while seeing the
                exact share reaching the farmer who grew it.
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
              SHOSHYO
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 SHOSHYO · MIT License</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#marketplace" className="hover:text-zinc-900">
              Marketplace
            </a>
            <a href="#rates" className="hover:text-zinc-900">
              Price Index
            </a>
            <a href="#sell" className="hover:text-zinc-900">
              Sell Produce
            </a>
            <a href="#network" className="hover:text-zinc-900">
              Direct Network
            </a>
          </div>
        </div>
      </footer>

      {/* Basket feedback banner */}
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
              setToastMessage(null);
              setIsBasketOpen(true);
            }}
            className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 whitespace-nowrap"
          >
            Open Basket
          </button>
        </div>
      )}

      <ProductDetailModal
        listing={activeListing}
        currency={currency}
        onClose={() => setActiveListing(null)}
        onAddToBasket={handleAddToBasket}
      />

      <BasketDrawer
        isOpen={isBasketOpen}
        items={basketItems}
        currency={currency}
        onClose={() => setIsBasketOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBasket={() => setBasketItems([])}
      />
    </div>
  );
}
