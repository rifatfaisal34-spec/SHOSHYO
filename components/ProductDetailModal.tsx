"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Minus,
  Plus,
  Check,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import {
  type MarketplaceListing,
  formatBdt,
  getUnitPriceForQty,
} from "@/lib/marketplace-data";
import {
  CATEGORY_LABELS,
  LISTING_BN,
  ROLE_LABELS,
  UI_TEXT,
} from "@/lib/i18n";
import { useMarketplace } from "./MarketplaceProvider";
import { SafeMedia } from "./SafeMedia";

interface ProductDetailModalProps {
  listing: MarketplaceListing | null;
  onClose: () => void;
  onAddToBasket: (listing: MarketplaceListing, qty: number) => void;
}

export function ProductDetailModal({
  listing,
  onClose,
  onAddToBasket,
}: ProductDetailModalProps) {
  const { lang } = useMarketplace();
  const [qty, setQty] = useState(1);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [inquiryNote, setInquiryNote] = useState("");
  const [inquirySentMsg, setInquirySentMsg] = useState<string | null>(null);

  useEffect(() => {
    if (listing) {
      setQty(1);
      setShowConnectForm(false);
      setInquirySentMsg(null);
      setInquiryNote("");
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

  const t = UI_TEXT[lang].modal;
  const bnItem = lang === "bn" ? LISTING_BN[listing.id] : undefined;
  const displayTitle = bnItem?.title || listing.title;
  const displayUnit = bnItem?.unit || listing.unit;
  const displayGrade = bnItem?.gradeLabel || listing.gradeLabel;
  const displayDesc = bnItem?.description || listing.description;
  const displayCategory =
    CATEGORY_LABELS[listing.category]?.[lang] || listing.category;
  const displayRole = ROLE_LABELS[listing.sellerRole]?.[lang] || listing.sellerRole;

  const pricing = getUnitPriceForQty(listing, qty);
  const lineTotalBdt = pricing.discountedUnitBdt * qty;
  const retailSavingsBdt =
    (listing.retailBenchmarkBdt - pricing.discountedUnitBdt) * qty;

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim()) {
      setInquirySentMsg(
        lang === "bn"
          ? "যোগাযোগের জন্য আপনার নাম ও মোবাইল নম্বর দিন।"
          : "Please enter your name and mobile number to connect."
      );
      return;
    }
    setInquirySentMsg(
      lang === "bn"
        ? `${listing.sellerName} (${listing.upazila})-এর কাছে আপনার অনুরোধ পাঠানো হয়েছে। শীঘ্রই ${senderPhone.trim()} নম্বরে যোগাযোগ করা হবে।`
        : `Direct connection request sent to ${listing.sellerName} (${listing.upazila}). Expect callback on ${senderPhone.trim()}.`
    );
    setSenderName("");
    setSenderPhone("");
    setInquiryNote("");
  };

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
              alt={displayTitle}
              visualKind={listing.visualKind}
              title={displayTitle}
              subtitle={displayCategory}
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="font-medium uppercase tracking-wider text-zinc-700">
                  {displayCategory}
                </span>
                <span aria-hidden="true">·</span>
                <span>{displayRole}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {listing.upazila}, {listing.originRegion}
                </span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-zinc-900"
              >
                {displayTitle}
              </h2>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-600">
                <span>
                  <span className="font-medium text-zinc-900">
                    {listing.sellerName}
                  </span>{" "}
                  · {displayGrade}
                </span>
                <button
                  type="button"
                  onClick={() => setShowConnectForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>
                    {showConnectForm ? t.viewBreakdown : t.connectDirectly}
                  </span>
                </button>
              </div>

              {showConnectForm ? (
                <form
                  onSubmit={handleSendInquiry}
                  className="mt-5 space-y-3 border-t border-zinc-200 pt-5"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {t.inquiryTitle} ({listing.sellerName})
                  </h3>
                  <p className="text-xs text-zinc-600">{t.inquiryDesc}</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "আপনার নাম বা প্রতিষ্ঠান"
                          : "Your name or storefront"
                      }
                      aria-label="Your name or storefront"
                      className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "মোবাইল / বিকাশ নম্বর"
                          : "Mobile / bKash number"
                      }
                      aria-label="Mobile number"
                      className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={inquiryNote}
                    onChange={(e) => setInquiryNote(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? `${displayTitle} সম্পর্কে আপনার প্রশ্ন লিখুন...`
                        : `Message about ${listing.title}...`
                    }
                    aria-label="Message to seller"
                    className="w-full rounded-lg border border-zinc-300 bg-white p-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                  />
                  {inquirySentMsg && (
                    <p className="text-xs font-medium text-[#1B4332]">
                      {inquirySentMsg}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]"
                  >
                    {t.sendInquiry}
                  </button>
                </form>
              ) : (
                <>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                    {displayDesc}
                  </p>

                  <div className="mt-5 border-t border-zinc-200 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {t.breakdownTitle} ({displayUnit})
                    </h3>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <dt className="text-zinc-600">{t.farmGatePayout}</dt>
                        <dd className="font-mono tabular-nums text-zinc-900">
                          {formatBdt(listing.farmGatePriceBdt)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-zinc-600">
                          {t.tieredCommission} ({pricing.commissionRatePct}%)
                        </dt>
                        <dd className="font-mono tabular-nums text-zinc-900">
                          {formatBdt(pricing.commissionPerUnitBdt)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-zinc-600">{t.logisticsFee}</dt>
                        <dd className="font-mono tabular-nums text-zinc-900">
                          {formatBdt(listing.platformLogisticsBdt)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between border-t border-zinc-200/80 pt-2 font-medium">
                        <dt className="text-zinc-900">
                          {t.yourPrice} ({pricing.activeTierLabel})
                        </dt>
                        <dd className="font-mono tabular-nums text-[#1B4332]">
                          {formatBdt(pricing.discountedUnitBdt)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <dt>{t.urbanRetail}</dt>
                        <dd className="font-mono tabular-nums line-through">
                          {formatBdt(listing.retailBenchmarkBdt)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 border-t border-zinc-200/80 pt-4 text-xs text-zinc-600">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" />
                    <span>{t.qaBanner}</span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {t.volumeTiers}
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
                            <span className="flex items-center justify-between text-xs font-medium">
                              <span>
                                {tier.minQty}+ {displayUnit.split(" ")[0]}
                              </span>
                              {isActive && (
                                <Check className="h-3.5 w-3.5 text-[#1B4332]" />
                              )}
                            </span>
                            <span className="mt-0.5 block font-mono text-xs tabular-nums text-zinc-500">
                              {tier.discountPercent > 0
                                ? `${tier.discountPercent}% ${
                                    lang === "bn" ? "ছাড়" : "off"
                                  }`
                                : lang === "bn"
                                  ? "সাধারণ"
                                  : "Standard"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-zinc-600">
                  {t.qty}
                </span>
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
                  {listing.stockQty} {t.inStock}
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
                <span>{t.addToBasket}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatBdt(lineTotalBdt)}
                </span>
              </button>
            </div>

            {retailSavingsBdt > 0 && (
              <p className="mt-2 text-right font-mono text-xs tabular-nums text-zinc-500">
                {t.savesPrefix} {formatBdt(retailSavingsBdt)} {t.savesSuffix}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
