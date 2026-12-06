"use client";

import { useState, useMemo } from "react";
import { Check, Plus, ShieldCheck } from "lucide-react";
import {
  IMPLEMENTATION_PHASES,
  formatBdt,
  getTieredCommissionRatePct,
  type PickupResponsibility,
} from "@/lib/marketplace-data";
import {
  PHASES_BN,
  PILOT_BN_LABELS,
  PILOT_TX_BN,
  RESEARCH_QUOTES_BN,
  UI_TEXT,
} from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { BasketDrawer } from "./BasketDrawer";

export function PilotOperationsView() {
  const {
    lang,
    listings,
    orderHistory,
    pilotTransactions,
    addPilotTransaction,
    researchQuotes,
    addResearchQuote,
  } = useMarketplace();
  const t = UI_TEXT[lang].pilot;
  const pbn = PILOT_BN_LABELS;
  const isBn = lang === "bn";

  // 1. Unit Economics & Break-Even Calculator State
  const [monthlyOpexBdt, setMonthlyOpexBdt] = useState(45000);
  const [avgLotValueBdt, setAvgLotValueBdt] = useState(5000);
  const [pricingModel, setPricingModel] = useState<"tiered" | "legacy-flat">(
    "tiered"
  );
  const [includeInputSupply, setIncludeInputSupply] = useState(true);

  // 2. Logistics Per-Lot Estimator State
  const [pickupMode, setPickupMode] =
    useState<PickupResponsibility>("shoshyo-van");
  const [lotWeightKg, setLotWeightKg] = useState(100);
  const [distanceKm, setDistanceKm] = useState(18);

  // 3. Competitive Differentiation Calculator State
  const [benchmarkLotGrossBdt, setBenchmarkLotGrossBdt] = useState(10000);

  // 4. 5-Phase Roadmap active selection
  const [selectedPhaseNum, setSelectedPhaseNum] = useState(2);

  // 5. Record Pilot Transaction Form State
  const [txCrop, setTxCrop] = useState("");
  const [txUpazila, setTxUpazila] = useState("");
  const [txSeller, setTxSeller] = useState("");
  const [txBuyer, setTxBuyer] = useState("");
  const [txGrossBdt, setTxGrossBdt] = useState("");
  const [txLogisticsBdt, setTxLogisticsBdt] = useState("");
  const [txFeedback, setTxFeedback] = useState("");
  const [txNotice, setTxNotice] = useState<string | null>(null);

  // 6. Log Primary Research Interview Form State
  const [interviewName, setInterviewName] = useState("");
  const [interviewRole, setInterviewRole] = useState("Vegetable Farmer");
  const [interviewLocation, setInterviewLocation] = useState("");
  const [interviewQuote, setInterviewQuote] = useState("");
  const [interviewMetric, setInterviewMetric] = useState("");
  const [interviewNotice, setInterviewNotice] = useState<string | null>(null);

  // Unit Economics Calculations
  const economics = useMemo(() => {
    const tieredRate = getTieredCommissionRatePct(avgLotValueBdt, "Farmer");
    const produceRevenuePerLot =
      pricingModel === "tiered"
        ? Math.round(avgLotValueBdt * (tieredRate / 100))
        : 40; // Legacy flat ৳40 on ৳2,000 (2%)
    const effectiveRatePct =
      pricingModel === "tiered"
        ? tieredRate
        : Number(((40 / avgLotValueBdt) * 100).toFixed(1));

    // If Input-Supplier monetization (4% on seed/fertilizer lots) is active,
    // assume 1 input order per 4 produce lots at avg ৳3,000 -> +৳30 blended contribution per produce lot
    const blendedInputContribution = includeInputSupply ? 30 : 0;
    const totalRevenuePerLot = produceRevenuePerLot + blendedInputContribution;

    const breakEvenLotsMonthly = Math.ceil(
      monthlyOpexBdt / Math.max(1, totalRevenuePerLot)
    );
    const breakEvenLotsDaily = Math.ceil(breakEvenLotsMonthly / 26);
    const breakEvenGmvMonthly = breakEvenLotsMonthly * avgLotValueBdt;

    return {
      effectiveRatePct,
      produceRevenuePerLot,
      blendedInputContribution,
      totalRevenuePerLot,
      breakEvenLotsMonthly,
      breakEvenLotsDaily,
      breakEvenGmvMonthly,
    };
  }, [monthlyOpexBdt, avgLotValueBdt, pricingModel, includeInputSupply]);

  // Logistics Per-Lot Calculation
  const logisticsEstimate = useMemo(() => {
    const baseDispatch =
      pickupMode === "shoshyo-van"
        ? 140
        : pickupMode === "hub-dropoff"
          ? 75
          : 90;
    const distanceFactor = Math.round(distanceKm * 6.5);
    const weightFactor = Math.round(lotWeightKg * 1.15);
    const totalLotCostBdt = baseDispatch + distanceFactor + weightFactor;
    const costPerKgBdt = Number((totalLotCostBdt / Math.max(1, lotWeightKg)).toFixed(2));
    const responsibilitySummary = isBn
      ? pickupMode === "shoshyo-van"
        ? "কৃষক ক্ষেতে ওজন ও ঝুড়ি সাজাবেন · শস্য ভ্যান পিকআপ, মান যাচাই ও ডেলিভারি করবে · বিলে ক্রেতা গাড়ি ভাড়া দেবেন"
        : pickupMode === "hub-dropoff"
          ? "কৃষক নিকটস্থ শস্য সংগ্রহ কেন্দ্রে পৌঁছে দেবেন · শস্য একসাথে বড় গাড়িতে পাঠাবে · খামার পিকআপের চেয়ে ৩৫% কম খরচ"
          : "ডিলার পার্টনার পরিবহনে সার-বীজ পাঠাবেন · কৃষক দলের সাথে ৫০/৫০ ভাড়া ভাগাভাগি"
      : pickupMode === "shoshyo-van"
        ? "Farmer weighs & crates at gate · SHOSHYO van picks up, inspects, & delivers · Buyer pays transport on invoice"
        : pickupMode === "hub-dropoff"
          ? "Farmer delivers to nearest SHOSHYO regional hub · SHOSHYO consolidates regional trunk haul · Buyer saves 35% vs. farm-gate van"
          : "Input Supplier dispatches bulk bags via partner carrier · Freight split 50/50 with farmer cluster";
    return {
      totalLotCostBdt,
      costPerKgBdt,
      responsibilitySummary,
    };
  }, [pickupMode, lotWeightKg, distanceKm, isBn]);

  // Competitive Farmer Net Earnings Benchmark
  const competitors = useMemo(() => {
    const aratCommission = Math.round(benchmarkLotGrossBdt * 0.12);
    const aratDhortaWeightCut = Math.round(benchmarkLotGrossBdt * 0.05);
    const aratTransport = 300;
    const aratNet =
      benchmarkLotGrossBdt -
      aratCommission -
      aratDhortaWeightCut -
      aratTransport;

    const fasholSpread = Math.round(benchmarkLotGrossBdt * 0.085);
    const fasholHubCost = 320;
    const fasholNet = benchmarkLotGrossBdt - fasholSpread - fasholHubCost;

    const sadaiMargin = Math.round(benchmarkLotGrossBdt * 0.1);
    const sadaiHandling = 360;
    const sadaiNet = benchmarkLotGrossBdt - sadaiMargin - sadaiHandling;

    const shoshyoTieredPct = getTieredCommissionRatePct(
      benchmarkLotGrossBdt,
      "Farmer"
    );
    const shoshyoFeeIfShared = Math.round(
      benchmarkLotGrossBdt * (shoshyoTieredPct / 100)
    );
    const shoshyoNet = benchmarkLotGrossBdt - shoshyoFeeIfShared;

    return [
      {
        channel: isBn ? "শস্য (সরাসরি নির্ধারিত হার)" : "SHOSHYO (Direct Tiered)",
        commissionOrCut: isBn
          ? `${shoshyoTieredPct}% কমিশন · ০% ঢলতা কাটা`
          : `${shoshyoTieredPct}% tiered · 0% weight cut`,
        weightLossBdt: 0,
        farmerNetBdt: shoshyoNet,
        netPct: Number(((shoshyoNet / benchmarkLotGrossBdt) * 100).toFixed(1)),
        settlementSpeed: isBn ? "পিকআপেই বিকাশ পেমেন্ট" : "Instant bKash on pickup",
      },
      {
        channel: isBn ? "ফসল (অ্যাগ্রিগেটর তুলনা)" : "Fashol (Aggregator Benchmark)",
        commissionOrCut: isBn
          ? "~৮.৫% মার্জিন + হাব পরিবহন"
          : "~8.5% spread + hub transport",
        weightLossBdt: fasholHubCost,
        farmerNetBdt: fasholNet,
        netPct: Number(((fasholNet / benchmarkLotGrossBdt) * 100).toFixed(1)),
        settlementSpeed: isBn ? "২৪–৪৮ ঘণ্টায় ব্যাংক/এমএফএস" : "24–48 hrs bank/MFS",
      },
      {
        channel: isBn ? "সদাই (অ্যাগ্রো রিটেইল তুলনা)" : "Sadai (Agro Retail Benchmark)",
        commissionOrCut: isBn
          ? "~১০% মার্জিন + প্যাকহাউস ফি"
          : "~10% margin + packhouse fee",
        weightLossBdt: sadaiHandling,
        farmerNetBdt: sadaiNet,
        netPct: Number(((sadaiNet / benchmarkLotGrossBdt) * 100).toFixed(1)),
        settlementSpeed: isBn ? "৪৮–৭২ ঘণ্টা" : "48–72 hrs cycle",
      },
      {
        channel: isBn ? "স্থানীয় প্রচলিত আড়তদার" : "Traditional Local Aratdar",
        commissionOrCut: isBn
          ? "১২% আড়তদারি + ৫% ঢলতা ওজন কাটা"
          : "12% commission + 5% dhorta cut",
        weightLossBdt: aratDhortaWeightCut + aratTransport,
        farmerNetBdt: aratNet,
        netPct: Number(((aratNet / benchmarkLotGrossBdt) * 100).toFixed(1)),
        settlementSpeed: isBn ? "৩–৫ দিন পর নগদ" : "3–5 days deferred cash",
      },
    ];
  }, [benchmarkLotGrossBdt, isBn]);

  // National Coverage Metrics
  const coveredDivisionsCount = useMemo(
    () => new Set(listings.map((l) => l.division)).size,
    [listings]
  );

  const uniqueActiveBuyers = useMemo(() => {
    const names = new Set<string>();
    pilotTransactions.forEach((t) => names.add(t.buyerName));
    orderHistory.forEach((o) => names.add(o.buyerName));
    return names.size;
  }, [pilotTransactions, orderHistory]);

  const pilotTotals = useMemo(() => {
    return pilotTransactions.reduce(
      (acc, tx) => ({
        gmv: acc.gmv + tx.grossValueBdt,
        commission: acc.commission + tx.commissionRevenueBdt,
        logistics: acc.logistics + tx.logisticsCostBdt,
      }),
      { gmv: 0, commission: 0, logistics: 0 }
    );
  }, [pilotTransactions]);

  const activePhase =
    IMPLEMENTATION_PHASES.find((p) => p.phaseNumber === selectedPhaseNum) ||
    IMPLEMENTATION_PHASES[0];

  const handleRecordPilotTx = (e: React.FormEvent) => {
    e.preventDefault();
    const gross = Number(txGrossBdt);
    const logistics = Number(txLogisticsBdt);
    if (
      !txCrop.trim() ||
      !txSeller.trim() ||
      !txBuyer.trim() ||
      !Number.isFinite(gross) ||
      gross <= 0 ||
      !Number.isFinite(logistics) ||
      logistics < 0
    ) {
      setTxNotice(
        "Enter crop/input lot, seller, buyer, valid gross value, and logistics expense."
      );
      return;
    }
    const ratePct = getTieredCommissionRatePct(gross, "Farmer");
    const commissionRev = Math.round(gross * (ratePct / 100));
    const nextNumber = String(pilotTransactions.length + 1).padStart(3, "0");
    addPilotTransaction({
      id: `PLT-${nextNumber}`,
      date: new Date().toISOString().slice(0, 10),
      upazila: txUpazila.trim() || "Nationwide Hub",
      cropOrInput: txCrop.trim(),
      sellerName: txSeller.trim(),
      buyerName: txBuyer.trim(),
      grossValueBdt: Math.round(gross),
      commissionRatePct: ratePct,
      commissionRevenueBdt: commissionRev,
      logisticsCostBdt: Math.round(logistics),
      paymentChannel: "bKash on Pickup",
      qaStatus: "Weight & Grade A Verified",
      stakeholderFeedback:
        txFeedback.trim() ||
        "Digital scale & Grade A inspection passed; bKash pickup settlement completed.",
    });
    setTxCrop("");
    setTxUpazila("");
    setTxSeller("");
    setTxBuyer("");
    setTxGrossBdt("");
    setTxLogisticsBdt("");
    setTxFeedback("");
    setTxNotice(`Logged pilot transaction PLT-${nextNumber} (${ratePct}% tiered fee).`);
  };

  const handleAddResearchInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interviewName.trim() || !interviewQuote.trim()) {
      setInterviewNotice("Provide speaker name and field quotation.");
      return;
    }
    addResearchQuote({
      id: `q-custom-${Date.now()}`,
      speaker: interviewName.trim(),
      role: interviewRole,
      location: interviewLocation.trim() || "Bangladesh",
      quote: interviewQuote.trim(),
      metricTakeaway:
        interviewMetric.trim() || "Field interview logged during active pilot",
    });
    setInterviewName("");
    setInterviewQuote("");
    setInterviewMetric("");
    setInterviewNotice("Added field interview quotation to demand validation log.");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
        {/* Top Context */}
        <div className="border-b border-zinc-200 pb-6">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-zinc-900 [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {t.subtitle}
          </p>
        </div>

        {/* 1. National Supply KPIs & 5-Phase Implementation Roadmap */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
              {t.trackerTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">{t.trackerSub}</p>

            <dl className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-zinc-700">
                    {isBn ? pbn.listingsOnboarded : "Nationwide Listings Active"}
                  </span>
                  <span className="tabular-nums text-[#1B4332]">
                    {listings.length} · {coveredDivisionsCount} /{" "}
                    {isBn ? "৮ বিভাগ" : "8 divisions"}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-zinc-100">
                  <div
                    className="h-full bg-[#1B4332] transition-all"
                    style={{
                      width: `${Math.min(100, (coveredDivisionsCount / 8) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-zinc-700">
                    {isBn ? pbn.activeBuyers : "Active Verified Buyers in Pilot"}
                  </span>
                  <span className="tabular-nums text-[#1B4332]">
                    {uniqueActiveBuyers} / {isBn ? pbn.target3 : "3 target"}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-zinc-100">
                  <div
                    className="h-full bg-[#1B4332] transition-all"
                    style={{
                      width: `${Math.min(100, (uniqueActiveBuyers / 3) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-zinc-100 pt-4">
                <div>
                  <div className="text-xs text-zinc-500">
                    {isBn ? pbn.pilotGmv : "Pilot GMV"}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-900">
                    {formatBdt(pilotTotals.gmv)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">
                    {isBn ? pbn.commissionRev : "Commission Rev"}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-[#1B4332]">
                    {formatBdt(pilotTotals.commission)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">
                    {isBn ? pbn.logisticsCost : "Logistics Cost"}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-900">
                    {formatBdt(pilotTotals.logistics)}
                  </div>
                </div>
              </div>
            </dl>
          </div>

          {/* 5-Phase Implementation Roadmap */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
              {t.roadmapTitle}
            </h2>
            <div className="mt-4 flex flex-wrap gap-1.5 rounded-lg bg-[#F0EEE8] p-1">
              {IMPLEMENTATION_PHASES.map((phase) => {
                const isSelected = phase.phaseNumber === selectedPhaseNum;
                return (
                  <button
                    key={phase.phaseNumber}
                    type="button"
                    onClick={() => setSelectedPhaseNum(phase.phaseNumber)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {lang === "bn"
                      ? `ধাপ ${phase.phaseNumber}`
                      : `Phase ${phase.phaseNumber}`}
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              {(() => {
                const bnPhase = isBn
                  ? PHASES_BN[activePhase.phaseNumber]
                  : undefined;
                const deliverables = bnPhase
                  ? bnPhase.deliverables
                  : activePhase.deliverables;
                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-zinc-900">
                        {isBn
                          ? `ধাপ ${activePhase.phaseNumber}: ${bnPhase?.title ?? activePhase.title}`
                          : `Phase ${activePhase.phaseNumber}: ${activePhase.title}`}
                      </h3>
                      <span className="text-xs font-medium text-[#1B4332]">
                        {isBn
                          ? `${pbn.status}: ${bnPhase?.status ?? activePhase.status}`
                          : `Status: ${activePhase.status}`}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-zinc-600">
                      {bnPhase ? bnPhase.objective : activePhase.objective}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-700">
                      {deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4332]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
                      {isBn
                        ? `${pbn.exitGate}: ${bnPhase?.exitGate ?? activePhase.exitGate}`
                        : `Exit Gate: ${activePhase.exitGate}`}
                    </p>
                  </>
                );
              })()}
            </div>
          </div>
        </section>

        {/* 2. Unit Economics & Break-Even Calculator + Logistics Cost Model */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 lg:grid-cols-12">
          {/* Break-Even & Tiered Revenue Simulator */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
              {t.calcTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">{t.calcSub}</p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="opex-input"
                  className="flex justify-between text-xs font-medium text-zinc-700"
                >
                  <span>{isBn ? pbn.monthlyOpex : "Monthly Operating Expenses"}</span>
                  <span className="tabular-nums text-zinc-900">
                    {formatBdt(monthlyOpexBdt)}
                  </span>
                </label>
                <input
                  id="opex-input"
                  type="range"
                  min={20000}
                  max={120000}
                  step={5000}
                  value={monthlyOpexBdt}
                  onChange={(e) => setMonthlyOpexBdt(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1B4332]"
                />
                <p className="mt-1 text-[11px] text-zinc-500">
                  {isBn
                    ? pbn.opexNote
                    : "Covers coordinator, hub rent, QA scales, & ops"}
                </p>
              </div>

              <div>
                <label
                  htmlFor="lot-val-input"
                  className="flex justify-between text-xs font-medium text-zinc-700"
                >
                  <span>{isBn ? pbn.avgLotVal : "Average Lot Value"}</span>
                  <span className="tabular-nums text-zinc-900">
                    {formatBdt(avgLotValueBdt)}
                  </span>
                </label>
                <input
                  id="lot-val-input"
                  type="range"
                  min={2000}
                  max={30000}
                  step={500}
                  value={avgLotValueBdt}
                  onChange={(e) => setAvgLotValueBdt(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1B4332]"
                />
                <p className="mt-1 text-[11px] text-zinc-500">
                  {isBn ? pbn.avgLotNote : "Retailer crate averages ৳4,500–৳12,000"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-4">
              <div className="flex items-center gap-1 rounded-lg bg-[#F0EEE8] p-1">
                <button
                  type="button"
                  onClick={() => setPricingModel("tiered")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    pricingModel === "tiered"
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600"
                  }`}
                >
                  {isBn ? pbn.tieredBtn : "Tiered (3.5%–5.0%)"}
                </button>
                <button
                  type="button"
                  onClick={() => setPricingModel("legacy-flat")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    pricingModel === "legacy-flat"
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600"
                  }`}
                >
                  {isBn ? pbn.flatBtn : "Legacy Flat ৳40 (2%)"}
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700">
                <input
                  type="checkbox"
                  checked={includeInputSupply}
                  onChange={(e) => setIncludeInputSupply(e.target.checked)}
                  className="h-4 w-4 accent-[#1B4332]"
                />
                <span>
                  {isBn
                    ? pbn.includeInput
                    : "Include 4% Input-Supplier Commission"}
                </span>
              </label>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-4">
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? pbn.commRate : "Commission Rate"}
                </div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                  {economics.effectiveRatePct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? pbn.netRevLot : "Net Rev / Lot"}
                </div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-[#1B4332]">
                  {formatBdt(economics.totalRevenuePerLot)}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? pbn.breakEvenLots : "Break-Even Lots/Mo"}
                </div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                  {economics.breakEvenLotsMonthly.toLocaleString("en-US")}
                </div>
                <div className="text-[11px] tabular-nums text-zinc-500">
                  ~{economics.breakEvenLotsDaily}{" "}
                  {isBn ? pbn.lotsPerDay : "lots/day"}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">
                  {isBn ? pbn.breakEvenGmv : "Break-Even GMV"}
                </div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                  {formatBdt(economics.breakEvenGmvMonthly)}
                </div>
              </div>
            </div>
          </div>

          {/* Per-Lot Logistics Responsibility Estimator */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
              {t.logisticsTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">{t.logisticsSub}</p>

            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="logistics-mode"
                  className="block text-xs font-medium text-zinc-700"
                >
                  {isBn ? pbn.transportMode : "Collection & Transport Mode"}
                </label>
                <select
                  id="logistics-mode"
                  value={pickupMode}
                  onChange={(e) =>
                    setPickupMode(e.target.value as PickupResponsibility)
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs font-medium text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                >
                  <option value="shoshyo-van">
                    {isBn ? pbn.vanPickup : "SHOSHYO Van Pickup at Farm Gate"}
                  </option>
                  <option value="hub-dropoff">
                    {isBn
                      ? pbn.hubDropoff
                      : "Farmer Drop-off at Upazila Collection Hub"}
                  </option>
                  <option value="supplier-freight">
                    {isBn
                      ? pbn.supplierFreight
                      : "Input Supplier Shared Regional Freight"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="lot-weight"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    {isBn ? pbn.lotWeight : "Lot Weight (kg)"}
                  </label>
                  <input
                    id="lot-weight"
                    type="number"
                    min={20}
                    max={2000}
                    value={lotWeightKg}
                    onChange={(e) =>
                      setLotWeightKg(Math.max(20, Number(e.target.value) || 20))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="haul-distance"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    {isBn ? pbn.distanceKm : "Distance (km)"}
                  </label>
                  <input
                    id="haul-distance"
                    type="number"
                    min={2}
                    max={250}
                    value={distanceKm}
                    onChange={(e) =>
                      setDistanceKm(Math.max(2, Number(e.target.value) || 2))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-zinc-200 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-600">
                  {isBn
                    ? pbn.estPerLot
                    : "Estimated Cost Per Agricultural Lot"}
                </span>
                <span className="text-xl font-semibold tabular-nums text-[#1B4332]">
                  {formatBdt(logisticsEstimate.totalLotCostBdt)}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between text-xs text-zinc-500">
                <span>{isBn ? pbn.unitFreight : "Unit Freight Rate"}</span>
                <span className="tabular-nums">
                  {formatBdt(logisticsEstimate.costPerKgBdt)} / kg
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                {logisticsEstimate.responsibilitySummary}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Competitive Differentiation: Farmer Net Earnings Benchmark */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
                {t.compTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">{t.compSub}</p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="benchmark-lot"
                className="text-xs font-medium text-zinc-700 whitespace-nowrap"
              >
                {isBn ? pbn.sampleLotValue : "Sample Lot Value (BDT):"}
              </label>
              <input
                id="benchmark-lot"
                type="number"
                min={2000}
                step={1000}
                value={benchmarkLotGrossBdt}
                onChange={(e) =>
                  setBenchmarkLotGrossBdt(
                    Math.max(1000, Number(e.target.value) || 2000)
                  )
                }
                className="h-9 w-28 rounded-lg border border-zinc-300 bg-white px-3 text-xs tabular-nums text-zinc-900 focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-[#FAF9F6] text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3">
                    {isBn ? pbn.colChannel : "Channel"}
                  </th>
                  <th className="px-4 py-3">
                    {isBn ? pbn.colFeeStructure : "Fee & Deduction Structure"}
                  </th>
                  <th className="px-4 py-3 text-right">
                    {isBn ? pbn.colFarmerNet : "Farmer Net Payout"}
                  </th>
                  <th className="px-4 py-3 text-right">
                    {isBn ? pbn.colShareRetained : "Share Retained"}
                  </th>
                  <th className="px-4 py-3">
                    {isBn ? pbn.colSettlement : "Settlement Timing"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {competitors.map((row) => (
                  <tr key={row.channel} className="hover:bg-[#FAF9F6]/70">
                    <td className="px-4 py-3.5 font-medium text-zinc-900">
                      {row.channel}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-zinc-600">
                      {row.commissionOrCut}
                    </td>
                    <td className="px-4 py-3.5 text-right text-sm font-semibold tabular-nums text-[#1B4332]">
                      {formatBdt(row.farmerNetBdt)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-xs tabular-nums text-zinc-800">
                      {row.netPct}%
                    </td>
                    <td className="px-4 py-3.5 text-xs text-zinc-600">
                      {row.settlementSpeed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Market Demand Validation (18 Producers & 10 Retailers + 3 Quotes) */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
                {t.researchTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">{t.researchSub}</p>

              <div className="mt-6 grid grid-cols-2 gap-6 border-y border-zinc-200 py-5 sm:grid-cols-4">
                <div>
                  <div className="text-xl font-semibold tabular-nums text-zinc-900">
                    18 + 10
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {isBn
                      ? pbn.interviewed
                      : "Producers & retailers interviewed"}
                  </div>
                </div>
                <div>
                  <div className="text-xl font-semibold tabular-nums text-[#1B4332]">
                    83%
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {isBn
                      ? pbn.acceptFee
                      : "Farmers accept 4%–5% fee for bKash pickup"}
                  </div>
                </div>
                <div>
                  <div className="text-xl font-semibold tabular-nums text-zinc-900">
                    78%
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {isBn
                      ? pbn.citeWeightCut
                      : "Cite aratdar weight cuts as top loss"}
                  </div>
                </div>
                <div>
                  <div className="text-xl font-semibold tabular-nums text-zinc-900">
                    90%
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {isBn
                      ? pbn.wantGraded
                      : "Retailers want grade-checked crates"}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {researchQuotes.map((q) => {
                  const bnQ = isBn ? RESEARCH_QUOTES_BN[q.id] : undefined;
                  return (
                    <blockquote
                      key={q.id}
                      className="rounded-xl border border-zinc-200 bg-white p-5"
                    >
                      <p className="text-sm leading-relaxed text-zinc-700">
                        &ldquo;{bnQ ? bnQ.quote : q.quote}&rdquo;
                      </p>
                      <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs">
                        <span className="font-medium text-zinc-900">
                          {bnQ ? bnQ.speaker : q.speaker} ·{" "}
                          {bnQ ? bnQ.role : q.role} ·{" "}
                          {bnQ ? bnQ.location : q.location}
                        </span>
                        <span className="text-[#1B4332]">
                          {bnQ ? bnQ.metricTakeaway : q.metricTakeaway}
                        </span>
                      </footer>
                    </blockquote>
                  );
                })}
              </div>
            </div>

            {/* Log Additional Interview */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
                  {isBn ? pbn.logInterviewTitle : "Log Field Interview Evidence"}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {isBn
                    ? pbn.logInterviewSub
                    : "Record additional producer or retailer feedback gathered during pilot onboarding."}
                </p>

                <form
                  onSubmit={handleAddResearchInterview}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <label
                      htmlFor="int-name"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.respondentName : "Respondent Full Name"}
                    </label>
                    <input
                      id="int-name"
                      type="text"
                      value={interviewName}
                      onChange={(e) => setInterviewName(e.target.value)}
                      placeholder="e.g. Md. Jahangir Alam"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="int-role"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {isBn ? pbn.role : "Role"}
                      </label>
                      <select
                        id="int-role"
                        value={interviewRole}
                        onChange={(e) => setInterviewRole(e.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-2.5 text-xs text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      >
                        <option value="Vegetable Farmer">
                          {isBn ? "সবজি কৃষক" : "Vegetable Farmer"}
                        </option>
                        <option value="Produce Retailer">
                          {isBn ? "খুচরা বিক্রেতা" : "Produce Retailer"}
                        </option>
                        <option value="Input Supplier">
                          {isBn ? "উপকরণ সরবরাহকারী" : "Input Supplier"}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="int-loc"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {isBn ? pbn.upazilaMarket : "Upazila / Market"}
                      </label>
                      <input
                        id="int-loc"
                        type="text"
                        value={interviewLocation}
                        onChange={(e) => setInterviewLocation(e.target.value)}
                        placeholder={
                          isBn
                            ? "যেমন: যশোর, কুমিল্লা, সিলেট"
                            : "e.g. Jashore, Cumilla, Sylhet"
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="int-quote"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.directQuote : "Direct Quotation"}
                    </label>
                    <textarea
                      id="int-quote"
                      rows={3}
                      value={interviewQuote}
                      onChange={(e) => setInterviewQuote(e.target.value)}
                      placeholder="Summarize their pricing pain point or feedback on bKash pickup..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] p-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="int-metric"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.measuredTakeaway : "Measured Takeaway"}
                    </label>
                    <input
                      id="int-metric"
                      type="text"
                      value={interviewMetric}
                      onChange={(e) => setInterviewMetric(e.target.value)}
                      placeholder="e.g. Willing to commit 150 kg/week"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  {interviewNotice && (
                    <p className="text-xs font-medium text-[#1B4332]">
                      {interviewNotice}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-zinc-900 hover:border-[#1B4332] hover:text-[#1B4332]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>
                      {isBn ? pbn.saveQuoteBtn : "Save Field Quotation"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Operational Validation: Real-World Pilot Transaction Ledger */}
        <section className="mt-12 border-t border-zinc-200 pt-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#1B4332]" />
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
                  {t.txTitle}
                </h2>
              </div>
              <p className="mt-1 text-sm text-zinc-600">{t.txSub}</p>

              <div className="mt-5 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-[#FAF9F6] font-semibold uppercase tracking-wider text-zinc-500">
                      <th className="px-4 py-3">
                        {isBn ? pbn.colLotParties : "Lot & Parties"}
                      </th>
                      <th className="px-4 py-3 text-right">
                        {isBn ? pbn.colGrossVal : "Gross Value"}
                      </th>
                      <th className="px-4 py-3 text-right">
                        {isBn ? pbn.colComm : "Commission"}
                      </th>
                      <th className="px-4 py-3 text-right">
                        {isBn ? pbn.colLogistics : "Logistics"}
                      </th>
                      <th className="px-4 py-3">
                        {isBn ? pbn.colQaFeedback : "QA & Feedback"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {pilotTransactions.map((tx) => {
                      const bnTx = isBn ? PILOT_TX_BN[tx.id] : undefined;
                      return (
                        <tr key={tx.id} className="align-top hover:bg-[#FAF9F6]/70">
                          <td className="px-4 py-3.5">
                            <div className="font-semibold text-zinc-900">
                              {tx.id} · {tx.date} · {tx.upazila}
                            </div>
                            <div className="mt-0.5 font-medium text-zinc-800">
                              {bnTx ? bnTx.cropOrInput : tx.cropOrInput}
                            </div>
                            <div className="mt-0.5 text-zinc-500">
                              {tx.sellerName} → {tx.buyerName}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-right tabular-nums text-zinc-900">
                            {formatBdt(tx.grossValueBdt)}
                          </td>
                          <td className="px-4 py-3.5 text-right tabular-nums text-[#1B4332]">
                            {formatBdt(tx.commissionRevenueBdt)}
                            <div className="text-[11px] text-zinc-500">
                              ({tx.commissionRatePct}%)
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-right tabular-nums text-zinc-700">
                            {formatBdt(tx.logisticsCostBdt)}
                          </td>
                          <td className="px-4 py-3.5 text-zinc-600">
                            <div className="font-medium text-zinc-800">
                              {bnTx ? bnTx.paymentChannel : tx.paymentChannel} ·{" "}
                              {bnTx ? bnTx.qaStatus : tx.qaStatus}
                            </div>
                            <p className="mt-1 max-w-xs leading-relaxed">
                              {bnTx
                                ? bnTx.stakeholderFeedback
                                : tx.stakeholderFeedback}
                            </p>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Record Pilot Transaction Form */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
                  {isBn ? pbn.recordTxTitle : "Record Pilot Transaction"}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {isBn
                    ? pbn.recordTxSub
                    : "Document a completed pickup transaction with bKash settlement and QA outcome."}
                </p>

                <form
                  onSubmit={handleRecordPilotTx}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <label
                      htmlFor="tx-crop"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.cropQty : "Crop / Input & Quantity"}
                    </label>
                    <input
                      id="tx-crop"
                      type="text"
                      value={txCrop}
                      onChange={(e) => setTxCrop(e.target.value)}
                      placeholder="e.g. Green Chilies (150 kg)"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tx-upazila"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.upazilaMarket : "Upazila / District"}
                    </label>
                    <input
                      id="tx-upazila"
                      type="text"
                      value={txUpazila}
                      onChange={(e) => setTxUpazila(e.target.value)}
                      placeholder={
                        isBn
                          ? "যেমন: যশোর সদর / গাজীপুর"
                          : "e.g. Jashore Sadar / Cumilla"
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tx-seller"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.farmerSeller : "Farmer / Seller"}
                    </label>
                    <input
                      id="tx-seller"
                      type="text"
                      value={txSeller}
                      onChange={(e) => setTxSeller(e.target.value)}
                      placeholder="e.g. Padma Growers Collective"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tx-buyer"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.buyerRetailer : "Buyer / Retailer"}
                    </label>
                    <input
                      id="tx-buyer"
                      type="text"
                      value={txBuyer}
                      onChange={(e) => setTxBuyer(e.target.value)}
                      placeholder="e.g. Dhaka Fresh Depot"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="tx-gross"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {isBn ? pbn.grossBdt : "Gross Value (BDT)"}
                      </label>
                      <input
                        id="tx-gross"
                        type="number"
                        min="1"
                        value={txGrossBdt}
                        onChange={(e) => setTxGrossBdt(e.target.value)}
                        placeholder="9000"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="tx-logistics"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {isBn ? pbn.logisticsBdt : "Logistics (BDT)"}
                      </label>
                      <input
                        id="tx-logistics"
                        type="number"
                        min="0"
                        value={txLogisticsBdt}
                        onChange={(e) => setTxLogisticsBdt(e.target.value)}
                        placeholder="320"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-sm tabular-nums text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="tx-feedback"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {isBn ? pbn.feedback : "Stakeholder Feedback"}
                    </label>
                    <input
                      id="tx-feedback"
                      type="text"
                      value={txFeedback}
                      onChange={(e) => setTxFeedback(e.target.value)}
                      placeholder="Instant bKash received; zero bruising"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-[#FAF9F6] px-3 text-xs text-zinc-900 focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {txNotice && (
                    <p className="text-xs font-medium text-[#1B4332]">
                      {txNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>
                      {isBn ? pbn.logTxBtn : "Log Pilot Transaction"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BasketDrawer />
    </div>
  );
}
