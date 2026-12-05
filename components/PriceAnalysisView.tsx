"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Plus,
  Search,
  ExternalLink,
  Check,
} from "lucide-react";
import {
  BBS_HISTORICAL_FARMGATE,
  CROP_INVENTORY_GROUPS,
  DAM_AND_DHAKA_RETAIL_BENCHMARKS,
  INITIAL_PRICE_DATABASE,
  JASHORE_DHAKA_OBSERVATIONS,
  SUPPLY_CHAIN_STEPS,
  type MacroCategory,
  type PriceDatabaseRecord,
} from "@/lib/price-analysis-data";
import { formatBdt } from "@/lib/marketplace-data";
import { PRICE_ANALYSIS_TEXT } from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { BasketDrawer } from "./BasketDrawer";

const MACRO_CATEGORIES: Array<"All" | MacroCategory> = [
  "All",
  "Vegetables & Tuber Crops",
  "Fruits & Cash Crops",
  "Grains & Cereals",
  "Pulses, Oilseeds & Spices",
];

const MACRO_CAT_BN: Record<"All" | MacroCategory, string> = {
  All: "সব বিভাগ",
  "Vegetables & Tuber Crops": "শাকসবজি ও কন্দজাতীয়",
  "Fruits & Cash Crops": "ফল ও অর্থকরী ফসল",
  "Grains & Cereals": "চাল ও খাদ্যশস্য",
  "Pulses, Oilseeds & Spices": "ডাল, তৈলবীজ ও মসলা",
};

type DbSort = "farmer-share-asc" | "spread-desc" | "spoilage-desc";

export function PriceAnalysisView() {
  const { lang } = useMarketplace();
  const isBn = lang === "bn";
  const t = PRICE_ANALYSIS_TEXT[lang];

  // Interactive Farmer's Share Simulator
  const [simFarmgate, setSimFarmgate] = useState(42);
  const [simRetail, setSimRetail] = useState(120);
  const [simTruckCost, setSimTruckCost] = useState(19500);

  // 13-Column Database State
  const [records, setRecords] = useState<PriceDatabaseRecord[]>(
    INITIAL_PRICE_DATABASE
  );
  const [dbCategory, setDbCategory] = useState<"All" | MacroCategory>("All");
  const [priorityOnly, setPriorityOnly] = useState(false);
  const [dbSearch, setDbSearch] = useState("");
  const [dbSort, setDbSort] = useState<DbSort>("farmer-share-asc");

  // Crop Inventory Tab
  const [inventoryTab, setInventoryTab] = useState<MacroCategory>(
    "Vegetables & Tuber Crops"
  );

  // Add District Price Observation Form
  const [newCropEn, setNewCropEn] = useState("");
  const [newCropBn, setNewCropBn] = useState("");
  const [newCat, setNewCat] = useState<MacroCategory>(
    "Vegetables & Tuber Crops"
  );
  const [newDistrict, setNewDistrict] = useState("Bogura Sadar");
  const [newSeason, setNewSeason] = useState("Rabi (Nov–Feb)");
  const [newFarmgate, setNewFarmgate] = useState("");
  const [newLocalWholesale, setNewLocalWholesale] = useState("");
  const [newDhakaWholesale, setNewDhakaWholesale] = useState("");
  const [newRetail, setNewRetail] = useState("");
  const [newTransportKg, setNewTransportKg] = useState("1.82");
  const [newSpoilagePct, setNewSpoilagePct] = useState("8");
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const simResults = useMemo(() => {
    const safeRetail = Math.max(1, simRetail);
    const farmerSharePct = Number(((simFarmgate / safeRetail) * 100).toFixed(1));
    const remainingSharePct = Number(
      Math.max(0, 100 - farmerSharePct).toFixed(1)
    );
    const gapBdt = Math.max(0, simRetail - simFarmgate);
    // 11-tonne truck = 11,000 kg
    const transportPerKg = Number((simTruckCost / 11000).toFixed(2));
    // Under SHOSHYO direct farmer-to-retailer (~4.5% commission on farmgate + direct van/truck freight)
    const directRetailTarget = Math.round(
      simFarmgate * 1.045 + transportPerKg * 2.2
    );
    const directFarmerSharePct = Number(
      ((simFarmgate / Math.max(1, directRetailTarget)) * 100).toFixed(1)
    );
    return {
      farmerSharePct,
      remainingSharePct,
      gapBdt,
      transportPerKg,
      directRetailTarget,
      directFarmerSharePct,
    };
  }, [simFarmgate, simRetail, simTruckCost]);

  const filteredRecords = useMemo(() => {
    const q = dbSearch.trim().toLowerCase();
    const list = records.filter((r) => {
      const matchesCat = dbCategory === "All" || r.category === dbCategory;
      const matchesPriority = !priorityOnly || r.priorityForDirectProcurement;
      const matchesQ =
        !q ||
        r.cropEn.toLowerCase().includes(q) ||
        r.cropBn.includes(q) ||
        r.districtEn.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchesCat && matchesPriority && matchesQ;
    });

    const getShare = (r: PriceDatabaseRecord) =>
      r.farmgateBdt && r.retailBdt ? (r.farmgateBdt / r.retailBdt) * 100 : 999;
    const getSpread = (r: PriceDatabaseRecord) =>
      r.farmgateBdt && r.retailBdt ? r.retailBdt - r.farmgateBdt : -1;

    return [...list].sort((a, b) => {
      if (dbSort === "farmer-share-asc") return getShare(a) - getShare(b);
      if (dbSort === "spread-desc") return getSpread(b) - getSpread(a);
      return b.spoilagePct - a.spoilagePct;
    });
  }, [records, dbCategory, priorityOnly, dbSearch, dbSort]);

  const activeInventoryGroups = useMemo(
    () => CROP_INVENTORY_GROUPS.filter((g) => g.macroCategory === inventoryTab),
    [inventoryTab]
  );

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const fg = newFarmgate.trim() ? Number(newFarmgate) : null;
    const lw = newLocalWholesale.trim() ? Number(newLocalWholesale) : null;
    const dw = newDhakaWholesale.trim() ? Number(newDhakaWholesale) : null;
    const rt = newRetail.trim() ? Number(newRetail) : null;
    const tr = Number(newTransportKg) || 1.8;
    const sp = Number(newSpoilagePct) || 5;

    if (!newCropEn.trim() || rt === null || !Number.isFinite(rt) || rt <= 0) {
      setFormNotice(
        isBn
          ? "ফসলের নাম এবং বৈধ খুচরা দাম (৳) লিখুন।"
          : "Enter crop name and a valid retail price (BDT)."
      );
      return;
    }

    const created: PriceDatabaseRecord = {
      id: `db-custom-${Date.now()}`,
      cropEn: newCropEn.trim(),
      cropBn: newCropBn.trim() || newCropEn.trim(),
      category: newCat,
      districtEn: newDistrict.trim() || "Bogura Sadar",
      districtBn: newDistrict.trim() || "বগুড়া সদর",
      harvestSeasonEn: newSeason.trim() || "Rabi",
      harvestSeasonBn: newSeason.trim() || "রবি",
      unit: "kg",
      farmgateBdt: fg !== null && Number.isFinite(fg) ? fg : null,
      farmgateSourceNoteEn:
        fg !== null
          ? "Field observation logged"
          : "Grower price pending district quote",
      farmgateSourceNoteBn:
        fg !== null ? "মাঠ পর্যবেক্ষণ যুক্ত" : "জেলা পর্যায়ের দর অপেক্ষমাণ",
      localWholesaleBdt: lw !== null && Number.isFinite(lw) ? lw : null,
      dhakaWholesaleBdt: dw !== null && Number.isFinite(dw) ? dw : null,
      retailBdt: rt,
      retailRangeLabel: `৳${rt}/kg observed`,
      transportCostPerKgBdt: tr,
      spoilagePct: sp,
      priorityForDirectProcurement:
        fg !== null && rt > 0 ? (fg / rt) * 100 < 50 : false,
    };

    setRecords((prev) => [created, ...prev]);
    setNewCropEn("");
    setNewCropBn("");
    setNewFarmgate("");
    setNewLocalWholesale("");
    setNewDhakaWholesale("");
    setNewRetail("");
    setFormNotice(
      isBn
        ? `"${created.cropBn}" ডেটাবেজে যোগ করা হয়েছে।`
        : `Added "${created.cropEn}" to the 13-column price database.`
    );
  };

  const handleExportCsv = () => {
    const headers = [
      "Crop",
      "Bangla",
      "Category",
      "District",
      "Harvest Season",
      "Farmgate (BDT/kg)",
      "Local Wholesale (BDT/kg)",
      "Dhaka Wholesale (BDT/kg)",
      "Retail (BDT/kg)",
      "Transport Cost (BDT/kg)",
      "Spoilage (%)",
      "Farmer Share (%)",
      "Price Difference (BDT/kg)",
    ];
    const rows = filteredRecords.map((r) => {
      const share =
        r.farmgateBdt && r.retailBdt
          ? ((r.farmgateBdt / r.retailBdt) * 100).toFixed(1)
          : "";
      const diff =
        r.farmgateBdt !== null && r.retailBdt !== null
          ? (r.retailBdt - r.farmgateBdt).toFixed(2)
          : "";
      return [
        `"${r.cropEn}"`,
        `"${r.cropBn}"`,
        `"${r.category}"`,
        `"${r.districtEn}"`,
        `"${r.harvestSeasonEn}"`,
        r.farmgateBdt ?? "",
        r.localWholesaleBdt ?? "",
        r.dhakaWholesaleBdt ?? "",
        r.retailBdt ?? "",
        r.transportCostPerKgBdt,
        r.spoilagePct,
        share,
        diff,
      ].join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shoshyo_bangladesh_price_analysis.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
        {/* Header */}
        <div className="border-b border-zinc-200 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.back}</span>
          </Link>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-zinc-900 [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600">
            {t.subtitle}
          </p>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-zinc-500">
            {t.disclaimer}
          </p>
        </div>

        {/* 1. Three Price Tiers */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
            {t.threePricesTitle}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-[#1B4332]">
                {t.tier1Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                {t.tier1Desc}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-zinc-900">
                {t.tier2Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                {t.tier2Desc}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-zinc-900">
                {t.tier3Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                {t.tier3Desc}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Farmer's Share Calculator & Supply Chain Cost Bridge */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 lg:grid-cols-12">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
              {t.calcTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">{t.calcSub}</p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="sim-fg"
                  className="flex justify-between text-xs font-medium text-zinc-700"
                >
                  <span>
                    {isBn
                      ? "কৃষক পর্যায়ের দাম (৳/কেজি)"
                      : "Farmgate Price (BDT/kg)"}
                  </span>
                  <span className="font-mono tabular-nums text-[#1B4332]">
                    {formatBdt(simFarmgate)} / {isBn ? "কেজি" : "kg"}
                  </span>
                </label>
                <input
                  id="sim-fg"
                  type="range"
                  min={15}
                  max={180}
                  step={1}
                  value={simFarmgate}
                  onChange={(e) => setSimFarmgate(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="sim-rt"
                  className="flex justify-between text-xs font-medium text-zinc-700"
                >
                  <span>
                    {isBn
                      ? "ঢাকা খুচরা বাজারদর (৳/কেজি)"
                      : "Urban Retail Price (BDT/kg)"}
                  </span>
                  <span className="font-mono tabular-nums text-zinc-900">
                    {formatBdt(simRetail)} / {isBn ? "কেজি" : "kg"}
                  </span>
                </label>
                <input
                  id="sim-rt"
                  type="range"
                  min={30}
                  max={250}
                  step={2}
                  value={simRetail}
                  onChange={(e) => setSimRetail(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="sim-truck"
                  className="flex justify-between text-xs font-medium text-zinc-700"
                >
                  <span>
                    {isBn
                      ? "১১-টন ট্রাক ভাড়া ও টোল (যশোর → ঢাকা)"
                      : "11-Tonne Truck Freight & Tolls (Jashore → Dhaka)"}
                  </span>
                  <span className="font-mono tabular-nums text-zinc-900">
                    {formatBdt(simTruckCost)} ({formatBdt(simResults.transportPerKg)}/kg)
                  </span>
                </label>
                <input
                  id="sim-truck"
                  type="range"
                  min={14000}
                  max={25000}
                  step={500}
                  value={simTruckCost}
                  onChange={(e) => setSimTruckCost(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#1B4332]"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-3">
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? "কৃষকের অংশ" : "Farmer's Share"}
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1B4332]">
                  {simResults.farmerSharePct}%
                </div>
                <div className="text-[11px] text-zinc-500">
                  {isBn ? "বাকি বণ্টন ও ক্ষতি" : "Remaining margin/cost"}:{" "}
                  {simResults.remainingSharePct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? "খামার–খুচরা ব্যবধান" : "Farmgate–Retail Gap"}
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-900">
                  {formatBdt(simResults.gapBdt)}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {isBn ? "পরিবহন, শ্রম, পচন, মধ্যস্বত্বভোগী" : "Freight, labor, spoilage, tiers"}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? "শস্য সরাসরি সংগ্রহ" : "SHOSHYO Direct Share"}
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1B4332]">
                  {simResults.directFarmerSharePct}%
                </div>
                <div className="text-[11px] text-zinc-500">
                  {isBn ? "লক্ষ্য ল্যান্ডেড দর" : "Est. direct"}:{" "}
                  {formatBdt(simResults.directRetailTarget)}/kg
                </div>
              </div>
            </div>
          </div>

          {/* 6-Step Distribution Chain */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
              {isBn
                ? "যশোর–ঢাকা ৬-ধাপের সরবরাহ শৃঙ্খল ও খরচ"
                : "Jashore → Dhaka 6-Stage Supply Chain"}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {isBn
                ? "ডিসেম্বর ২০২৬-এ শিম যশোর পাইকারিতে ৳৫০/কেজি থেকে ঢাকায় ৳১০০–১৪০/কেজি (+১০০–১৮০%) হয়েছে।"
                : "Country beans (শিম) jumped from ৳50/kg in Jashore (4 Dec) to ৳100–140/kg in Dhaka (5 Dec) — a 100–180% gap across stages."}
            </p>

            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SUPPLY_CHAIN_STEPS.map((s) => (
                <li
                  key={s.step}
                  className="border-b border-zinc-100 pb-3 text-xs"
                >
                  <div className="font-mono text-[11px] text-zinc-400">
                    {isBn ? `ধাপ ${s.step}` : `Stage ${s.step}`}
                  </div>
                  <div className="mt-0.5 font-semibold text-zinc-900">
                    {isBn ? s.actorBn : s.actorEn}
                  </div>
                  <div className="mt-0.5 text-zinc-600">
                    {isBn ? s.descBn : s.descEn}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Jashore (Satmail–Barinagar) vs Dhaka Observations (4–5 Dec 2026) */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
            {t.jashoreTitle}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600">
            {t.jashoreSub}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Jashore vs Dhaka Table */}
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white lg:col-span-7">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 bg-[#FAF9F6] font-semibold uppercase tracking-wider text-zinc-500">
                    <th className="px-4 py-3">
                      {isBn ? "সবজি" : "Vegetable"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {isBn
                        ? "যশোর পাইকারি (৳)"
                        : "Jashore Wholesale"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {isBn ? "ঢাকা খুচরা (৳)" : "Dhaka Retail"}
                    </th>
                    <th className="px-4 py-3 text-right">
                      {isBn ? "ব্যবধান" : "Indicative Jump"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {JASHORE_DHAKA_OBSERVATIONS.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF9F6]/70">
                      <td className="px-4 py-3 font-medium text-zinc-900">
                        {isBn
                          ? `${row.cropBn} (${row.cropEn})`
                          : `${row.cropEn} (${row.cropBn})`}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-[#1B4332]">
                        {isBn && row.jashoreNoteBn
                          ? row.jashoreNoteBn
                          : row.jashoreNoteEn
                            ? row.jashoreNoteEn
                            : row.jashoreWholesaleMin === row.jashoreWholesaleMax
                              ? `৳${row.jashoreWholesaleMin}`
                              : `৳${row.jashoreWholesaleMin}–${row.jashoreWholesaleMax}`}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-zinc-900">
                        {isBn && row.dhakaNoteBn
                          ? row.dhakaNoteBn
                          : row.dhakaNoteEn
                            ? row.dhakaNoteEn
                            : row.dhakaRetailMin !== null
                              ? `৳${row.dhakaRetailMin}–${row.dhakaRetailMax}`
                              : "Varies"}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-zinc-600">
                        {row.spreadPctLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Other Dhaka Vegetables (4–5 Dec 2026) */}
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white lg:col-span-5">
              <div className="border-b border-zinc-200 bg-[#FAF9F6] px-4 py-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
                  {isBn
                    ? "ঢাকার অন্যান্য সবজির খুচরা দর (৪–৫ ডিসে ২০২৬)"
                    : "Other Dhaka Retail Vegetables (4–5 Dec 2026)"}
                </h3>
              </div>
              <table className="w-full border-collapse text-left text-xs">
                <tbody className="divide-y divide-zinc-100">
                  {DAM_AND_DHAKA_RETAIL_BENCHMARKS.filter(
                    (r) => r.group === "dhaka-veg"
                  ).map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF9F6]/70">
                      <td className="px-4 py-2.5 font-medium text-zinc-900">
                        {isBn
                          ? `${row.productBn} (${row.productEn})`
                          : `${row.productEn} (${row.productBn})`}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums text-zinc-900">
                        ৳{row.retailMin}–{row.retailMax} /{" "}
                        {isBn ? row.unitBn : row.unitEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. 13-Column Bangladesh Agricultural Price & Margin Database */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
                {t.dbTitle}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-zinc-600">{t.dbSub}</p>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-10 items-center gap-2 self-start rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-[#1B4332] hover:text-[#1B4332] whitespace-nowrap shrink-0 lg:self-auto"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isBn ? "CSV ডাউনলোড" : "Download CSV"}</span>
            </button>
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#F0EEE8] p-1">
              {MACRO_CATEGORIES.map((cat) => {
                const active = dbCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDbCategory(cat)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {isBn ? MACRO_CAT_BN[cat] : cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPriorityOnly((v) => !v)}
                className={`min-h-10 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  priorityOnly
                    ? "border-[#1B4332] bg-[#1B4332] text-white"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-[#1B4332]"
                }`}
              >
                {isBn
                  ? "অগ্রাধিকার সরাসরি সংগ্রহ (৯ ফসল)"
                  : "Priority Direct Procurement (9 Crops)"}
              </button>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input
                  type="search"
                  value={dbSearch}
                  onChange={(e) => setDbSearch(e.target.value)}
                  placeholder={isBn ? "ফসল বা জেলা খুঁজুন" : "Search crop or district"}
                  className="h-10 w-52 rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <select
                aria-label="Sort price database"
                value={dbSort}
                onChange={(e) => setDbSort(e.target.value as DbSort)}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-700 focus:border-[#1B4332] focus:outline-none"
              >
                <option value="farmer-share-asc">
                  {isBn
                    ? "সাজান: কৃষকের অংশ কম থেকে বেশি"
                    : "Sort: Lowest Farmer Share"}
                </option>
                <option value="spread-desc">
                  {isBn ? "সাজান: সর্বোচ্চ মূল্য ব্যবধান" : "Sort: Largest Price Gap"}
                </option>
                <option value="spoilage-desc">
                  {isBn ? "সাজান: সর্বোচ্চ পচন হার" : "Sort: Highest Spoilage %"}
                </option>
              </select>
            </div>
          </div>

          {/* 13-Column Table */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[1050px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 bg-[#FAF9F6] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-3.5 py-3">{isBn ? "ফসল ও বিভাগ" : "Crop & Category"}</th>
                  <th className="px-3.5 py-3">{isBn ? "জেলা ও মৌসুম" : "District & Season"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "খামার-মূল্য" : "Farmgate"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "স্থানীয় আড়ত" : "Local Wholesale"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "ঢাকা পাইকারি" : "Dhaka Wholesale"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "খুচরা দর" : "Retail"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "পরিবহন/কেজি" : "Transport"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "পচন %" : "Spoilage"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "কৃষকের অংশ" : "Farmer Share"}</th>
                  <th className="px-3.5 py-3 text-right">{isBn ? "মূল্য ব্যবধান" : "Price Diff"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredRecords.map((r) => {
                  const sharePct =
                    r.farmgateBdt !== null && r.retailBdt
                      ? ((r.farmgateBdt / r.retailBdt) * 100).toFixed(1)
                      : "—";
                  const diff =
                    r.farmgateBdt !== null && r.retailBdt !== null
                      ? r.retailBdt - r.farmgateBdt
                      : null;
                  return (
                    <tr key={r.id} className="align-top hover:bg-[#FAF9F6]/70">
                      <td className="px-3.5 py-3">
                        <div className="font-semibold text-zinc-900">
                          {isBn ? `${r.cropBn} (${r.cropEn})` : `${r.cropEn} (${r.cropBn})`}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          {isBn ? MACRO_CAT_BN[r.category] : r.category}
                          {r.priorityForDirectProcurement &&
                            (isBn ? " · সরাসরি সংগ্রহ অগ্রাধিকার" : " · Direct Priority")}
                        </div>
                        {(isBn ? r.priorityReasonBn : r.priorityReasonEn) && (
                          <div className="mt-1 max-w-[220px] text-[11px] text-zinc-600">
                            {isBn ? r.priorityReasonBn : r.priorityReasonEn}
                          </div>
                        )}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="font-medium text-zinc-800">
                          {isBn ? r.districtBn : r.districtEn}
                        </div>
                        <div className="text-[11px] text-zinc-500">
                          {isBn ? r.harvestSeasonBn : r.harvestSeasonEn}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-right">
                        <div className="font-mono font-semibold tabular-nums text-[#1B4332]">
                          {r.farmgateBdt !== null ? `৳${r.farmgateBdt}` : "—"}
                        </div>
                        <div className="mt-0.5 max-w-[140px] ml-auto text-[10px] text-zinc-400">
                          {isBn ? r.farmgateSourceNoteBn : r.farmgateSourceNoteEn}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums text-zinc-800">
                        {r.localWholesaleBdt !== null
                          ? `৳${r.localWholesaleBdt}`
                          : "—"}
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums text-zinc-800">
                        {r.dhakaWholesaleBdt !== null
                          ? `৳${r.dhakaWholesaleBdt}`
                          : "—"}
                      </td>
                      <td className="px-3.5 py-3 text-right">
                        <div className="font-mono font-semibold tabular-nums text-zinc-900">
                          {r.retailBdt !== null ? `৳${r.retailBdt}` : "—"}
                        </div>
                        <div className="text-[10px] text-zinc-500">
                          {r.retailRangeLabel}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums text-zinc-700">
                        ৳{r.transportCostPerKgBdt.toFixed(2)}
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums text-zinc-700">
                        {r.spoilagePct}%
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono font-semibold tabular-nums text-[#1B4332]">
                        {sharePct !== "—" ? `${sharePct}%` : "—"}
                      </td>
                      <td className="px-3.5 py-3 text-right font-mono tabular-nums text-zinc-900">
                        {diff !== null ? `৳${diff.toFixed(1)}` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Add District Observation Form */}
          <form
            onSubmit={handleAddRecord}
            className="mt-6 rounded-xl border border-zinc-200 bg-white p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-zinc-900">
                {isBn
                  ? "নতুন জেলা পর্যায়ের বাজার দর যোগ করুন"
                  : "Log New District Price Observation"}
              </h3>
              <span className="text-xs text-zinc-500">
                {isBn
                  ? "খামার-মূল্য ও খুচরা দরের ভিত্তিতে স্বয়ংক্রিয়ভাবে কৃষকের অংশ হিসাব হবে"
                  : "Automatically computes Farmer Share % & Farmgate–Retail gap"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              <input
                type="text"
                value={newCropEn}
                onChange={(e) => setNewCropEn(e.target.value)}
                placeholder={isBn ? "ফসলের নাম (ইংরেজি)" : "Crop (e.g. Bitter gourd)"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="text"
                value={newCropBn}
                onChange={(e) => setNewCropBn(e.target.value)}
                placeholder={isBn ? "বাংলা নাম (যেমন: করলা)" : "Bangla name (করলা)"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as MacroCategory)}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-2.5 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              >
                {MACRO_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {isBn ? MACRO_CAT_BN[cat] : cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newDistrict}
                onChange={(e) => setNewDistrict(e.target.value)}
                placeholder={isBn ? "জেলা" : "District"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="text"
                value={newSeason}
                onChange={(e) => setNewSeason(e.target.value)}
                placeholder={isBn ? "মৌসুম" : "Season"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.1"
                value={newFarmgate}
                onChange={(e) => setNewFarmgate(e.target.value)}
                placeholder={isBn ? "খামার-মূল্য (৳/কেজি)" : "Farmgate ৳/kg"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.1"
                value={newLocalWholesale}
                onChange={(e) => setNewLocalWholesale(e.target.value)}
                placeholder={isBn ? "স্থানীয় আড়ত (৳)" : "Local wholesale ৳"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.1"
                value={newDhakaWholesale}
                onChange={(e) => setNewDhakaWholesale(e.target.value)}
                placeholder={isBn ? "ঢাকা পাইকারি (৳)" : "Dhaka wholesale ৳"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.1"
                value={newRetail}
                onChange={(e) => setNewRetail(e.target.value)}
                placeholder={isBn ? "খুচরা দাম (৳/কেজি)" : "Retail ৳/kg"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.01"
                value={newTransportKg}
                onChange={(e) => setNewTransportKg(e.target.value)}
                placeholder={isBn ? "পরিবহন ৳/কেজি" : "Transport ৳/kg"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <input
                type="number"
                step="0.5"
                value={newSpoilagePct}
                onChange={(e) => setNewSpoilagePct(e.target.value)}
                placeholder={isBn ? "পচন %" : "Spoilage %"}
                className="h-10 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 font-mono text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] px-4 text-xs font-medium text-white hover:bg-[#143326]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isBn ? "রেকর্ড যোগ করুন" : "Add Observation"}</span>
              </button>
            </div>
            {formNotice && (
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#1B4332]">
                <Check className="h-3.5 w-3.5" />
                <span>{formNotice}</span>
              </p>
            )}
          </form>
        </section>

        {/* 5. 4-Category Crop Inventory & DAM Rice/Spice Benchmarks */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
            {t.inventoryTitle}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600">
            {t.inventorySub}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5 rounded-lg bg-[#F0EEE8] p-1">
            {(
              [
                "Vegetables & Tuber Crops",
                "Grains & Cereals",
                "Pulses, Oilseeds & Spices",
                "Fruits & Cash Crops",
              ] as MacroCategory[]
            ).map((cat) => {
              const active = inventoryTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setInventoryTab(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {isBn ? MACRO_CAT_BN[cat] : cat}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeInventoryGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-zinc-200 bg-white p-5"
              >
                <h3 className="text-sm font-semibold text-zinc-900">
                  {isBn ? group.subGroupBn : group.subGroupEn}
                </h3>
                <ul className="mt-3 divide-y divide-zinc-100 text-xs">
                  {group.items.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-baseline justify-between gap-2 py-2"
                    >
                      <span className="font-medium text-zinc-800">
                        {isBn
                          ? `${item.bn} (${item.en})`
                          : `${item.en} (${item.bn})`}
                      </span>
                      {(isBn ? item.detailBn : item.detailEn) && (
                        <span className="text-right text-[11px] text-zinc-500">
                          {isBn ? item.detailBn : item.detailEn}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contextual DAM Retail Benchmarks beside Grains or Spices */}
            {inventoryTab === "Grains & Cereals" && (
              <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-2">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {isBn
                    ? "ডিএএম ছাঁটা চালের খুচরা দর (৳/কেজি)"
                    : "DAM Milled Rice Retail Benchmarks (BDT/kg)"}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {isBn
                    ? "গুরুত্বপূর্ণ: এগুলো ছাঁটা চালের খুচরা দর; খামার পর্যায়ে ধানের দাম আলাদাভাবে তুলনা করতে হবে।"
                    : "Important: These are milled rice consumer prices, not paddy. Farmgate paddy prices must be compared separately."}
                </p>
                <table className="mt-3 w-full border-collapse text-left text-xs">
                  <tbody className="divide-y divide-zinc-100">
                    {DAM_AND_DHAKA_RETAIL_BENCHMARKS.filter(
                      (r) => r.group === "rice"
                    ).map((r) => (
                      <tr key={r.id}>
                        <td className="py-2 font-medium text-zinc-900">
                          {isBn ? r.productBn : r.productEn}
                        </td>
                        <td className="py-2 text-right font-mono font-semibold tabular-nums text-[#1B4332]">
                          ৳{r.retailMin}–{r.retailMax} /{" "}
                          {isBn ? r.unitBn : r.unitEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {inventoryTab === "Pulses, Oilseeds & Spices" && (
              <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-3">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {isBn
                    ? "ডিএএম মসলা ও ডালের খুচরা রেফারেন্স দর (৳/কেজি)"
                    : "DAM Spices & Pulses Retail Reference Rates (BDT/kg)"}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {isBn
                    ? "এগুলো ভোক্তা পর্যায়ের মানদণ্ড; কৃষক পর্যায়ের দাম হিসেবে ধরা যাবে না।"
                    : "Useful as consumer-price benchmarks only; should not be interpreted as farmgate prices."}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                  {DAM_AND_DHAKA_RETAIL_BENCHMARKS.filter(
                    (r) => r.group === "spices-pulses"
                  ).map((r) => (
                    <div
                      key={r.id}
                      className="flex items-baseline justify-between border-b border-zinc-100 py-2.5 text-xs"
                    >
                      <span className="font-medium text-zinc-800">
                        {isBn ? r.productBn : r.productEn}
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-zinc-900">
                        ৳{r.retailMin}–{r.retailMax}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. Historical BBS Harvest-Time Farmgate Prices + Official Sources */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 lg:grid-cols-12">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
              {t.bbsTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">{t.bbsSub}</p>

            <div className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {BBS_HISTORICAL_FARMGATE.map((row) => (
                <div
                  key={row.id}
                  className="flex items-baseline justify-between border-b border-zinc-100 py-2.5 text-xs"
                >
                  <span className="font-medium text-zinc-800">
                    {isBn
                      ? `${row.cropBn} (${row.cropEn})`
                      : `${row.cropEn} (${row.cropBn})`}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#1B4332]">
                    ৳{row.harvestPriceBdtPerKg.toFixed(2)} /{" "}
                    {isBn ? "কেজি" : "kg"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
                {t.sourcesTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                {t.sourcesSub}
              </p>

              <ul className="mt-5 space-y-3 border-t border-zinc-100 pt-4 text-xs">
                <li>
                  <a
                    href="https://market.dam.gov.bd/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1B4332] hover:underline"
                  >
                    <span>
                      {isBn
                        ? "কৃষি বিপণন অধিদপ্তর (DAM) দৈনিক বাজারদর"
                        : "Department of Agricultural Marketing (DAM) Portal"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <p className="mt-0.5 text-zinc-500">
                    {isBn
                      ? "বিভাগ, জেলা ও উপজেলা অনুযায়ী কৃষক, পাইকারি ও খুচরা দর"
                      : "Grower, Wholesale (পাইকারি), and Retail (খুচরা) daily records"}
                  </p>
                </li>
                <li className="text-zinc-600">
                  <span className="font-medium text-zinc-900">
                    {isBn
                      ? "বিবিএস ফসলকালীন কৃষক দর ও শ্রেণিবিভাগ"
                      : "BBS Harvest-Time Farmer Prices & Crop Classifications"}
                  </span>
                  <p className="mt-0.5 text-zinc-500">
                    {isBn
                      ? "অর্থবছর ২০২৪–২৫ ফসল কাটার সময়ের ঐতিহাসিক কৃষক মূল্য"
                      : "FY2024–25 harvest-time statistics compiled via NRF"}
                  </p>
                </li>
                <li className="text-zinc-600">
                  <span className="font-medium text-zinc-900">
                    {isBn
                      ? "সাতমাইল–বারিনগর (যশোর) ও ঢাকা বাজার পর্যবেক্ষণ"
                      : "Satmail–Barinagar (Jashore) & Dhaka Market Reports"}
                  </span>
                  <p className="mt-0.5 text-zinc-500">
                    {isBn
                      ? "৪–৫ ডিসেম্বর ২০২৬ সবজি দর ও ১১-টন ট্রাক পরিবহন খরচ"
                      : "4–5 Dec 2026 wholesale/retail corridor & ৳19k–20k freight"}
                  </p>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-zinc-100 pt-4">
              <Link
                href="/#sell"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]"
              >
                <span>
                  {isBn
                    ? "সরাসরি লট তালিকাভুক্ত করুন"
                    : "List Direct Farmgate Lot"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/pilot"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:border-[#1B4332]"
              >
                <span>
                  {isBn ? "পাইলট ও ইউনিট ইকোনমিক্স" : "Pilot Unit Economics"}
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BasketDrawer />
    </div>
  );
}
