"use client";

import { useState, useMemo } from "react";
import { Check, MapPin, Sprout, ShoppingBasket } from "lucide-react";
import {
  CROP_ADVISORY_GUIDES,
  SHOSHYO_HUBS,
  type BangladeshDivision,
  formatBdt,
} from "@/lib/marketplace-data";
import { ADVISORY_GUIDE_BN, DIVISION_LABELS, HUB_BN, UI_TEXT } from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SiteHeader } from "./SiteHeader";
import { BasketDrawer } from "./BasketDrawer";

export function AdvisoryAndHubsView() {
  const { lang, listings, addToBasket, setIsBasketOpen } = useMarketplace();
  const t = UI_TEXT[lang].advisory;

  const [selectedCropId, setSelectedCropId] = useState(
    CROP_ADVISORY_GUIDES[0].id
  );
  const [acres, setAcres] = useState(1.0);
  const [harvestOffsetPct, setHarvestOffsetPct] = useState(50);
  const [hubDivisionFilter, setHubDivisionFilter] = useState<
    "All" | BangladeshDivision
  >("All");
  const [bundleNotice, setBundleNotice] = useState<string | null>(null);

  const activeGuide =
    CROP_ADVISORY_GUIDES.find((g) => g.id === selectedCropId) ||
    CROP_ADVISORY_GUIDES[0];

  const calculations = useMemo(() => {
    const seedKg = Number((activeGuide.seedRateKgPerAcre * acres).toFixed(2));
    const compostBags = Math.max(
      1,
      Math.ceil(activeGuide.vermicompostBagsPerAcre * acres)
    );
    const pheromonePacks = Math.max(
      1,
      Math.ceil(activeGuide.pheromonePacksPerAcre * acres)
    );
    const expectedYieldKg = Math.round(
      activeGuide.expectedYieldKgPerAcre * acres
    );
    const projectedGrossBdt =
      expectedYieldKg * activeGuide.avgFarmGateBdtPerKg;

    const seedListing = listings.find((l) => l.id === "lot-seeds-03");
    const compostListing = listings.find((l) => l.id === "lot-compost-04");
    const pheromoneListing = listings.find((l) => l.id === "lot-pheromone-07");

    const seedPacksNeeded = seedKg > 0 ? Math.max(1, Math.ceil(seedKg)) : 0;
    const estInputCostBdt =
      (seedListing ? seedListing.farmGatePriceBdt * seedPacksNeeded : 0) +
      (compostListing ? compostListing.farmGatePriceBdt * compostBags : 0) +
      (pheromoneListing
        ? pheromoneListing.farmGatePriceBdt * pheromonePacks
        : 0);

    const deferredToHarvestBdt = Math.round(
      estInputCostBdt * (harvestOffsetPct / 100)
    );
    const upfrontCashBdt = estInputCostBdt - deferredToHarvestBdt;

    return {
      seedKg,
      seedPacksNeeded,
      compostBags,
      pheromonePacks,
      expectedYieldKg,
      projectedGrossBdt,
      estInputCostBdt,
      deferredToHarvestBdt,
      upfrontCashBdt,
    };
  }, [activeGuide, acres, harvestOffsetPct, listings]);

  const filteredHubs = useMemo(() => {
    if (hubDivisionFilter === "All") return SHOSHYO_HUBS;
    return SHOSHYO_HUBS.filter((h) => h.division === hubDivisionFilter);
  }, [hubDivisionFilter]);

  const handleOrderRecommendedBundle = () => {
    const compostListing = listings.find((l) => l.id === "lot-compost-04");
    const pheromoneListing = listings.find((l) => l.id === "lot-pheromone-07");
    const seedListing = listings.find((l) => l.id === "lot-seeds-03");

    if (calculations.seedPacksNeeded > 0 && seedListing) {
      addToBasket(seedListing, calculations.seedPacksNeeded);
    }
    if (compostListing) {
      addToBasket(compostListing, calculations.compostBags);
    }
    if (pheromoneListing) {
      addToBasket(pheromoneListing, calculations.pheromonePacks);
    }

    setBundleNotice(
      lang === "bn"
        ? `${acres.toFixed(2)} একরের জন্য ${calculations.compostBags}টি সার ব্যাগ ও ${calculations.pheromonePacks}টি ফেরোমন কিট ঝুড়িতে যোগ হয়েছে।`
        : `Added ${calculations.compostBags} bio-fertilizer bags, ${calculations.pheromonePacks} bio-shield kit(s)${
            calculations.seedPacksNeeded > 0
              ? `, and ${calculations.seedPacksNeeded} seed pack(s)`
              : ""
          } for ${acres.toFixed(2)} acre(s) to your basket.`
    );
    setIsBasketOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900">
      <SiteHeader />

      <main className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
        <div className="border-b border-zinc-200 pb-6">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-zinc-900 [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {t.subtitle}
          </p>
        </div>

        {/* Section 1: Interactive Crop Advisory & Input Calculator */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-[#1B4332]">
              <Sprout className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {t.plannerTag}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 rounded-lg bg-[#F0EEE8] p-1">
              {CROP_ADVISORY_GUIDES.map((guide) => {
                const active = guide.id === selectedCropId;
                const bnGuide = ADVISORY_GUIDE_BN[guide.id];
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => {
                      setSelectedCropId(guide.id);
                      setBundleNotice(null);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {lang === "bn" && bnGuide
                      ? bnGuide.shortName
                      : guide.cropName.split(" (")[0]}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
                  {lang === "bn" && ADVISORY_GUIDE_BN[activeGuide.id]
                    ? ADVISORY_GUIDE_BN[activeGuide.id].cropName
                    : activeGuide.cropName}
                </h2>
                <span className="text-xs text-zinc-500">
                  {lang === "bn" && ADVISORY_GUIDE_BN[activeGuide.id]
                    ? `${ADVISORY_GUIDE_BN[activeGuide.id].seasonWindow} · ${ADVISORY_GUIDE_BN[activeGuide.id].soilType}`
                    : `${activeGuide.seasonWindow} · ${activeGuide.soilType}`}
                </span>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="acreage-slider"
                  className="flex items-center justify-between text-xs font-medium text-zinc-700"
                >
                  <span>{t.plotSize}</span>
                  <span className="tabular-nums text-zinc-900">
                    {acres.toFixed(2)}{" "}
                    {lang === "bn" ? "একর" : "Acres"} ({Math.round(acres * 100)}{" "}
                    {lang === "bn" ? "শতাংশ" : "Decimals"})
                  </span>
                </label>
                <input
                  id="acreage-slider"
                  type="range"
                  min={0.25}
                  max={5}
                  step={0.25}
                  value={acres}
                  onChange={(e) => setAcres(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1B4332]"
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-zinc-200 py-5 sm:grid-cols-4">
                <div>
                  <div className="text-xs text-zinc-500">{t.seedRequired}</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                    {calculations.seedKg > 0
                      ? `${calculations.seedKg} kg`
                      : lang === "bn"
                        ? "কলম চারা"
                        : "Grafted Saplings"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">{t.vermicompost}</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                    {calculations.compostBags} {lang === "bn" ? "ব্যাগ" : "bags"}
                  </div>
                  <div className="text-[11px] tabular-nums text-zinc-500">
                    ({calculations.compostBags * 5} kg)
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">{t.pheromone}</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                    {calculations.pheromonePacks}{" "}
                    {lang === "bn"
                      ? "প্যাক"
                      : `pack${calculations.pheromonePacks > 1 ? "s" : ""}`}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">{t.estHarvest}</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-[#1B4332]">
                    {formatBdt(calculations.projectedGrossBdt)}
                  </div>
                  <div className="text-[11px] tabular-nums text-zinc-500">
                    ~{calculations.expectedYieldKg.toLocaleString("en-US")} kg
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-xs text-zinc-600">
                <p>
                  <span className="font-semibold text-zinc-800">
                    {lang === "bn" ? "সেচ সময়সূচী:" : "Irrigation Schedule:"}
                  </span>{" "}
                  {lang === "bn" && ADVISORY_GUIDE_BN[activeGuide.id]
                    ? ADVISORY_GUIDE_BN[activeGuide.id].irrigationSchedule
                    : activeGuide.irrigationSchedule}
                </p>
                <p>
                  <span className="font-semibold text-zinc-800">
                    {lang === "bn"
                      ? "ক্রেতা গ্রেড-এ মানদণ্ড:"
                      : "Buyer Grade A Standard:"}
                  </span>{" "}
                  {lang === "bn" && ADVISORY_GUIDE_BN[activeGuide.id]
                    ? ADVISORY_GUIDE_BN[activeGuide.id].gradeATarget
                    : activeGuide.gradeATarget}
                </p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-700">
                {(lang === "bn" && ADVISORY_GUIDE_BN[activeGuide.id]
                  ? ADVISORY_GUIDE_BN[activeGuide.id].advisoryNotes
                  : activeGuide.advisoryNotes
                ).map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4332]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Harvest-Linked Input Credit & 1-Click Input Bundle */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-900">
                {t.bundleTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                {t.bundleDesc}
              </p>

              <div className="mt-5">
                <label
                  htmlFor="offset-slider"
                  className="flex items-center justify-between text-xs font-medium text-zinc-700"
                >
                  <span>{t.offsetLabel}</span>
                  <span className="tabular-nums text-[#1B4332]">
                    {harvestOffsetPct}%
                  </span>
                </label>
                <input
                  id="offset-slider"
                  type="range"
                  min={0}
                  max={60}
                  step={10}
                  value={harvestOffsetPct}
                  onChange={(e) => setHarvestOffsetPct(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1B4332]"
                />
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-zinc-200 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-zinc-600">{t.totalInputCost}</dt>
                  <dd className="font-semibold tabular-nums text-zinc-900">
                    {formatBdt(calculations.estInputCostBdt)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">{t.upfrontDue}</dt>
                  <dd className="tabular-nums text-zinc-900">
                    {formatBdt(calculations.upfrontCashBdt)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">{t.offsetDue}</dt>
                  <dd className="font-semibold tabular-nums text-[#1B4332]">
                    {formatBdt(calculations.deferredToHarvestBdt)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              {bundleNotice && (
                <p className="mb-3 text-xs font-medium text-[#1B4332]">
                  {bundleNotice}
                </p>
              )}
              <button
                type="button"
                onClick={handleOrderRecommendedBundle}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <ShoppingBasket className="h-4 w-4" />
                <span>{t.orderBundleBtn}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 2: SHOSHYO Upazila Collection & Input Centers */}
        <section className="mt-14 border-t border-zinc-200 pt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-zinc-900">
                {t.hubsTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">{t.hubsSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#F0EEE8] p-1 sm:self-auto">
              {(
                [
                  "All",
                  "Dhaka",
                  "Khulna",
                  "Chattogram",
                  "Rajshahi",
                  "Sylhet",
                  "Rangpur",
                ] as const
              ).map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => setHubDivisionFilter(div)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    hubDivisionFilter === div
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {div === "All"
                    ? lang === "bn"
                      ? "সব বিভাগ"
                      : "All Hubs"
                    : lang === "bn"
                      ? DIVISION_LABELS[div].bn.replace(" বিভাগ", "")
                      : div}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredHubs.map((hub) => {
              const bnHub = HUB_BN[hub.id];
              const services =
                lang === "bn" && bnHub ? bnHub.services : hub.services;
              return (
                <article
                  key={hub.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-[#1B4332]" />
                      <span>
                        {lang === "bn" && bnHub
                          ? `${bnHub.upazila} · ${bnHub.district}`
                          : `${hub.upazila} · ${hub.district}`}
                      </span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
                      {lang === "bn" && bnHub ? bnHub.name : hub.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600">
                      {lang === "bn" && bnHub ? bnHub.address : hub.address}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {lang === "bn" && bnHub
                        ? bnHub.operatingHours
                        : hub.operatingHours}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-700">
                      {services.map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4332]" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                    <span>{hub.coordinator}</span>
                    <span className="tabular-nums text-zinc-900">
                      {hub.activeFarmersConnected}{" "}
                      {lang === "bn" ? "জন কৃষক" : "farmers"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <BasketDrawer />
    </div>
  );
}
