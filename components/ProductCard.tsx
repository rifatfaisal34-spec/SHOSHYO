"use client";

import { Plus, ArrowUpRight } from "lucide-react";
import {
  type CurrencyCode,
  type MarketplaceListing,
  formatCurrency,
} from "@/lib/marketplace-data";
import { SafeMedia } from "./SafeMedia";

interface ProductCardProps {
  listing: MarketplaceListing;
  currency: CurrencyCode;
  onSelect: (listing: MarketplaceListing) => void;
  onQuickAdd: (listing: MarketplaceListing) => void;
}

export function ProductCard({
  listing,
  currency,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const directPriceBdt =
    listing.farmGatePriceBdt + listing.platformLogisticsBdt;
  const savingsPct = Math.max(
    0,
    Math.round(
      ((listing.retailBenchmarkBdt - directPriceBdt) /
        listing.retailBenchmarkBdt) *
        100
    )
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(listing)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EFEA] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        aria-label={`Inspect ${listing.title}`}
      >
        <SafeMedia
          src={listing.image}
          alt={listing.title}
          visualKind={listing.visualKind}
          title={listing.title}
          subtitle={listing.category}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span className="font-medium uppercase tracking-wider text-zinc-600">
              {listing.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{listing.originRegion}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(listing)}
            className="mt-2 block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <h3 className="text-base font-semibold leading-snug text-zinc-900 group-hover:text-[#1B4332]">
              {listing.title}
            </h3>
          </button>

          <p className="mt-1.5 text-xs text-zinc-500">
            {listing.sellerName} · {listing.sellerRole}
          </p>
        </div>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-base font-semibold tabular-nums text-zinc-900">
                {formatCurrency(directPriceBdt, currency)}
              </span>
              <span className="ml-1 text-xs text-zinc-500">
                / {listing.unit}
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {savingsPct > 0
                ? `${savingsPct}% below retail`
                : `${listing.stockQty} available`}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickAdd(listing)}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add to Basket</span>
            </button>
            <button
              type="button"
              onClick={() => onSelect(listing)}
              className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
              aria-label={`View pricing breakdown for ${listing.title}`}
            >
              <span>Breakdown</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
