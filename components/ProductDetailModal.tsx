"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, Check } from "lucide-react";
import {
  type CurrencyCode,
  type MarketplaceListing,
  formatCurrency,
  getUnitPriceForQty,
} from "@/lib/marketplace-data";
import { SafeMedia } from "./SafeMedia";

interface ProductDetailModalProps {
  listing: MarketplaceListing | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToBasket: (listing: MarketplaceListing, qty: number) => void;
}

export function ProductDetailModal({
  listing,
  currency,
  onClose,
  onAddToBasket,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (listing) {
      setQty(1);
    }
  }, [listing]);

  useEffect(() => {
    if (!listing) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [listing, onClose]);

  if (!listing) return null;

  const pricing = getUnitPriceForQty(listing, qty);
  const lineTotalBdt = pricing.discountedUnitBdt * qty;
  const retailSavingsBdt =
    (listing.retailBenchmarkBdt - pricing.discountedUnitBdt) * qty;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 bg-zinc-950/45 backdrop-blur-[2px]"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.985 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-[#FAF9F6] shadow-xl lg:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/95 text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative min-h-[260px] bg-[#F1EFEA] lg:col-span-5 lg:min-h-full">
            <SafeMedia
              src={listing.image}
              alt={listing.title}
              visualKind={listing.visualKind}
              title={listing.title}
              subtitle={listing.category}
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="font-medium uppercase tracking-wider text-zinc-700">
                  {listing.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{listing.sellerRole}</span>
                <span aria-hidden="true">·</span>
                <span>{listing.originRegion}</span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-zinc-900"
              >
                {listing.title}
              </h2>

              <p className="mt-2 text-sm text-zinc-600">
                Supplied directly by{" "}
                <span className="font-medium text-zinc-900">
                  {listing.sellerName}
                </span>{" "}
                · {listing.harvestOrBatchNote}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                {listing.description}
              </p>

              <div className="mt-6 border-t border-zinc-200 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Transparent Unit Breakdown (per {listing.unit})
                </h3>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-zinc-600">
                      Direct Farm-Gate / Supplier Payout
                    </dt>
                    <dd className="font-mono tabular-nums text-zinc-900">
                      {formatCurrency(listing.farmGatePriceBdt, currency)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-zinc-600">
                      Crate Handling &amp; Direct Logistics
                    </dt>
                    <dd className="font-mono tabular-nums text-zinc-900">
                      {formatCurrency(listing.platformLogisticsBdt, currency)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-200/80 pt-2 font-medium">
                    <dt className="text-zinc-900">
                      Your Price ({pricing.activeTierLabel})
                    </dt>
                    <dd className="font-mono tabular-nums text-[#1B4332]">
                      {formatCurrency(pricing.discountedUnitBdt, currency)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <dt>Conventional Urban Retail Benchmark</dt>
                    <dd className="font-mono tabular-nums line-through">
                      {formatCurrency(listing.retailBenchmarkBdt, currency)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Volume Pricing Tiers
                </h3>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {listing.bulkTiers.map((tier) => {
                    const isActive =
                      pricing.activeTierLabel === tier.label;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setQty(tier.minQty)}
                        className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                          isActive
                            ? "border-[#1B4332] bg-[#1B4332]/5 text-zinc-900"
                            : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span>{tier.minQty}+ {listing.unit.split(" ")[0]}</span>
                          {isActive && (
                            <Check className="h-3.5 w-3.5 text-[#1B4332]" />
                          )}
                        </div>
                        <div className="mt-0.5 font-mono text-xs tabular-nums text-zinc-500">
                          {tier.discountPercent > 0
                            ? `${tier.discountPercent}% off`
                            : "Standard"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-zinc-600">Qty</span>
                <div className="inline-flex items-center rounded-lg border border-zinc-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-zinc-700 hover:text-zinc-950"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-12 text-center font-mono text-sm font-medium tabular-nums text-zinc-900">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQty((q) => Math.min(listing.stockQty, q + 1))
                    }
                    aria-label="Increase quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-zinc-700 hover:text-zinc-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  {listing.stockQty} in stock
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBasket(listing, qty);
                  onClose();
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
              >
                <span>Add to Basket</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(lineTotalBdt, currency)}
                </span>
              </button>
            </div>

            {retailSavingsBdt > 0 && (
              <p className="mt-2 text-right font-mono text-xs tabular-nums text-zinc-500">
                Saves {formatCurrency(retailSavingsBdt, currency)} vs. urban
                retail benchmark
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
