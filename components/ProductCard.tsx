"use client";

import { Plus, ArrowUpRight } from "lucide-react";
import {
  type MarketplaceListing,
  formatBdt,
  getUnitPriceForQty,
} from "@/lib/marketplace-data";
import { CATEGORY_LABELS, LISTING_BN, UI_TEXT } from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SafeMedia } from "./SafeMedia";

interface ProductCardProps {
  listing: MarketplaceListing;
  onSelect: (listing: MarketplaceListing) => void;
  onQuickAdd: (listing: MarketplaceListing) => void;
}

export function ProductCard({
  listing,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const { lang } = useMarketplace();
  const t = UI_TEXT[lang].marketplace;
  const bnItem = lang === "bn" ? LISTING_BN[listing.id] : undefined;
  const displayTitle = bnItem?.title || listing.title;
  const displayUnit = bnItem?.unit || listing.unit;
  const displayGrade = bnItem?.gradeLabel || listing.gradeLabel;
  const displayCategory = CATEGORY_LABELS[listing.category]?.[lang] || listing.category;

  const pricing = getUnitPriceForQty(listing, 1);
  const directPriceBdt = pricing.discountedUnitBdt;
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
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EFEA]">
        <SafeMedia
          src={listing.image}
          alt={displayTitle}
          visualKind={listing.visualKind}
          title={displayTitle}
          subtitle={displayCategory}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        <button
          type="button"
          onClick={() => onSelect(listing)}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B4332]"
          aria-label={`Inspect ${displayTitle}`}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span className="font-medium uppercase tracking-wider text-zinc-600">
              {displayCategory}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{listing.upazila}</span>
          </div>

          <h3 className="mt-2 text-base font-semibold leading-snug text-zinc-900 group-hover:text-[#1B4332]">
            <button
              type="button"
              onClick={() => onSelect(listing)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              {displayTitle}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-zinc-500">
            {listing.sellerName} · {displayGrade}
          </p>
        </div>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-base font-semibold tabular-nums text-zinc-900">
                {formatBdt(directPriceBdt)}
              </span>
              <span className="ml-1 text-xs text-zinc-500">
                / {displayUnit}
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {savingsPct > 0
                ? `${savingsPct}${t.belowRetail}`
                : `${listing.stockQty} ${t.available}`}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickAdd(listing)}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.addToBasket}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelect(listing)}
              className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] whitespace-nowrap shrink-0"
              aria-label={`View pricing breakdown for ${displayTitle}`}
            >
              <span>{t.breakdown}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
