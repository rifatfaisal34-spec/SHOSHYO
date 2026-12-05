"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plus, Check } from "lucide-react";
import {
  BUYER_DEMAND_REQUESTS,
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
  MARKET_RATES_BN,
  UI_TEXT,
} from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { BasketDrawer } from "./BasketDrawer";

export function SellAndRatesView() {
  const { lang, addListing } = useMarketplace();
  const t = UI_TEXT[lang];

  const [ratesTab, setRatesTab] = useState<"demand" | "rates">("demand");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("Fresh Produce");
  const [newSellerName, setNewSellerName] = useState("");
  const [newSellerRole, setNewSellerRole] = useState<SellerRole>("Farmer");
  const [newUpazila, setNewUpazila] = useState("Bogura Sadar");
  const [newUnit, setNewUnit] = useState("kg");
  const [newFarmGatePrice, setNewFarmGatePrice] = useState("");
  const [newStockQty, setNewStockQty] = useState("");
  const [publishNotice, setPublishNotice] = useState<string | null>(null);
  const [publishedTargetHref, setPublishedTargetHref] = useState<string>("/");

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
        "Fresh Produce": "produce",
        "Grains & Pulses": "produce",
        "Seeds & Seedlings": "seeds",
        "Pesticides & Crop Protection": "pesticide",
        "Fertilizers & Soil Nutrition": "fertilizer",
        "Farming Equipment": "equipment",
      };

    const targetTabMap: Partial<Record<Category, string>> = {
      "Seeds & Seedlings": "/inputs?tab=seeds",
      "Pesticides & Crop Protection": "/inputs?tab=pesticides",
      "Fertilizers & Soil Nutrition": "/inputs?tab=fertilizers",
      "Farming Equipment": "/inputs?tab=equipment",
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
    setPublishedTargetHref(targetTabMap[newCategory] || "/#harvests");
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
        <div className="border-b border-zinc-200 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {lang === "bn" ? "হোম ও ফসলের বাজারে ফিরুন" : "Back to Farmer Harvests"}
            </span>
          </Link>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {t.ratesAndSell.sellTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
            {t.ratesAndSell.sellSub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Open Buyer Demand & Market Benchmark Tab Switcher */}
          <div className="lg:col-span-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900">
                  {ratesTab === "demand"
                    ? t.ratesAndSell.demandTitle
                    : t.ratesAndSell.ratesTitle}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {ratesTab === "demand"
                    ? t.ratesAndSell.demandSub
                    : t.ratesAndSell.ratesSub}
                </p>
              </div>

              <div className="flex items-center gap-1 self-start rounded-lg border border-zinc-200 bg-white p-1 sm:self-auto">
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
              </div>
            </div>

            {ratesTab === "demand" ? (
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
                          {bnReq ? bnReq.quantityNeeded : req.quantityNeeded} ·{" "}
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
            ) : (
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
                      <th className="px-4 py-3">{t.ratesAndSell.colSupply}</th>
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
            )}
          </div>

          {/* Right: Publish Form */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-zinc-900">
                {lang === "bn" ? "নতুন লট প্রকাশ করুন" : "Publish New Lot"}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                {lang === "bn"
                  ? "একটি লটে একটিই একক পণ্য যুক্ত করুন—পিকআপের সময় ডিজিটাল পাল্লায় মেপে বিকাশে পেমেন্ট।"
                  : "List one distinct product per lot—verified on digital scale at pickup with instant bKash settlement."}
              </p>

              <form onSubmit={handlePublishListing} className="mt-5 space-y-3.5">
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
                          {CATEGORY_LABELS["Pesticides & Crop Protection"][lang]}
                        </option>
                        <option value="Fertilizers & Soil Nutrition">
                          {CATEGORY_LABELS["Fertilizers & Soil Nutrition"][lang]}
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
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-[#1B4332]">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{publishNotice}</span>
                    </p>
                    <Link
                      href={publishedTargetHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] underline underline-offset-2"
                    >
                      <span>
                        {lang === "bn"
                          ? "প্রকাশিত বিভাগে দেখুন"
                          : "View in marketplace tab"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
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
      </main>

      <BasketDrawer />
    </div>
  );
}
