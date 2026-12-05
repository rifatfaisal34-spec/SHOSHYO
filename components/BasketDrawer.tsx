"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import {
  formatBdt,
  getPickupLogisticsAdjustmentBdt,
  getUnitPriceForQty,
  type PickupResponsibility,
} from "@/lib/marketplace-data";
import { LISTING_BN, UI_TEXT } from "@/lib/i18n";
import {
  useMarketplace,
  type ConfirmedOrder,
} from "./MarketplaceProvider";

export function BasketDrawer() {
  const {
    lang,
    basketItems,
    isBasketOpen,
    setIsBasketOpen,
    updateBasketQty,
    removeBasketItem,
    clearBasket,
    orderHistory,
    recordCompletedOrder,
    repeatOrder,
  } = useMarketplace();

  const [buyerName, setBuyerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [buyerRole, setBuyerRole] = useState<
    "Consumer" | "Retailer" | "Farmer"
  >("Retailer");
  const [paymentMethod, setPaymentMethod] = useState<
    | "bKash Payment Upon Pickup"
    | "bKash Merchant Escrow"
    | "Harvest-Linked Input Offset"
  >("bKash Payment Upon Pickup");
  const [pickupMode, setPickupMode] =
    useState<PickupResponsibility>("shoshyo-van");
  const [requireScaleAndGradeCheck, setRequireScaleAndGradeCheck] =
    useState(true);
  const [formError, setFormError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  useEffect(() => {
    if (!isBasketOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBasketOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isBasketOpen, setIsBasketOpen]);

  const t = UI_TEXT[lang].basket;

  const totals = basketItems.reduce(
    (acc, item) => {
      const pricing = getUnitPriceForQty(item.listing, item.qty);
      const farmGatePart =
        Math.round(
          item.listing.farmGatePriceBdt *
            (1 - pricing.discountPercent / 100)
        ) * item.qty;
      const commissionPart =
        Math.round(
          pricing.commissionPerUnitBdt *
            (1 - pricing.discountPercent / 100)
        ) * item.qty;
      const adjustedLogisticsPerUnit = getPickupLogisticsAdjustmentBdt(
        item.listing.platformLogisticsBdt,
        pickupMode
      );
      const logisticsPart = adjustedLogisticsPerUnit * item.qty;
      const lineTotal = farmGatePart + commissionPart + logisticsPart;
      return {
        farmGateBdt: acc.farmGateBdt + farmGatePart,
        commissionBdt: acc.commissionBdt + commissionPart,
        logisticsBdt: acc.logisticsBdt + logisticsPart,
        totalBdt: acc.totalBdt + lineTotal,
        count: acc.count + item.qty,
      };
    },
    {
      farmGateBdt: 0,
      commissionBdt: 0,
      logisticsBdt: 0,
      totalBdt: 0,
      count: 0,
    }
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !phone.trim() || !deliveryAddress.trim()) {
      setFormError(
        lang === "bn"
          ? "অনুগ্রহ করে ক্রেতার নাম, বিকাশ মোবাইল নম্বর এবং ঠিকানা লিখুন।"
          : "Please enter buyer name, bKash-linked phone, and delivery address."
      );
      return;
    }
    if (!requireScaleAndGradeCheck) {
      setFormError(
        lang === "bn"
          ? "বিকাশ পিকআপ পেমেন্টের জন্য ওজন ও গ্রেড যাচাই সম্মতি নির্বাচন করুন।"
          : "Please confirm quantity weigh-in and product grade inspection for bKash pickup release."
      );
      return;
    }
    setFormError("");
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const createdOrder: ConfirmedOrder = {
      orderNumber: `SH-${randomCode}`,
      createdAt: new Date().toISOString().slice(0, 10),
      buyerName: buyerName.trim(),
      buyerRole,
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
      pickupMode,
      qaVerified: requireScaleAndGradeCheck,
      farmGateTotalBdt: totals.farmGateBdt,
      commissionTotalBdt: totals.commissionBdt,
      logisticsTotalBdt: totals.logisticsBdt,
      totalBdt: totals.totalBdt,
      itemCount: totals.count,
      items: basketItems,
    };

    recordCompletedOrder(createdOrder);
    setConfirmedOrder(createdOrder);
    clearBasket();
    setBuyerName("");
    setPhone("");
    setDeliveryAddress("");
  };

  return (
    <AnimatePresence>
      {isBasketOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order Basket"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[2px]"
            onClick={() => setIsBasketOpen(false)}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-[#FAF9F6] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-900">
                  {t.title}
                </h2>
                <p className="font-mono text-xs tabular-nums text-zinc-500">
                  {totals.count} {t.unitsSelected}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  setIsBasketOpen(false);
                }}
                aria-label="Close basket"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedOrder ? (
                <div className="rounded-xl border border-[#1B4332]/25 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-[#1B4332]">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="text-sm font-semibold">
                      {lang === "bn"
                        ? `অর্ডার #${confirmedOrder.orderNumber} নিশ্চিত হয়েছে`
                        : `Order #${confirmedOrder.orderNumber} Confirmed`}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {lang === "bn"
                      ? `আপনার অর্ডারটি শস্য খাতা ও পাইলট লগে সংরক্ষিত হয়েছে (${confirmedOrder.buyerName})।`
                      : `Logged to your SHOSHYO ledger and Pilot Operations log for ${confirmedOrder.buyerName} (${confirmedOrder.buyerRole}).`}
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
                    <div className="flex justify-between">
                      <dt>{t.settlement}</dt>
                      <dd className="text-zinc-900">
                        {confirmedOrder.paymentMethod}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>{t.farmGateShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(confirmedOrder.farmGateTotalBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>{t.commissionShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(confirmedOrder.commissionTotalBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>{t.logisticsShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(confirmedOrder.logisticsTotalBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-zinc-100 pt-2 text-sm font-semibold text-zinc-900">
                      <dt>{t.totalPayable}</dt>
                      <dd className="font-mono tabular-nums">
                        {formatBdt(confirmedOrder.totalBdt)}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      setIsBasketOpen(false);
                    }}
                    className="mt-5 w-full rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#143326]"
                  >
                    {t.returnBtn}
                  </button>
                </div>
              ) : basketItems.length === 0 ? (
                <div className="space-y-8">
                  <div className="py-10 text-center">
                    <p className="font-[family-name:var(--font-display)] text-lg font-medium text-zinc-900">
                      {t.emptyTitle}
                    </p>
                    <p className="mt-2 text-sm text-zinc-500">{t.emptySub}</p>
                  </div>

                  {orderHistory.length > 0 && (
                    <div className="border-t border-zinc-200 pt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {t.savedTitle}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500">{t.savedSub}</p>
                      <ul className="mt-4 space-y-3">
                        {orderHistory.slice(0, 3).map((ord) => (
                          <li
                            key={ord.orderNumber}
                            className="rounded-xl border border-zinc-200 bg-white p-4"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono font-semibold text-zinc-900">
                                #{ord.orderNumber} · {ord.createdAt}
                              </span>
                              <span className="font-mono tabular-nums text-zinc-700">
                                {formatBdt(ord.totalBdt)}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-600">
                              {ord.buyerName} · {ord.itemCount} ·{" "}
                              {ord.paymentMethod}
                            </p>
                            <button
                              type="button"
                              onClick={() => repeatOrder(ord)}
                              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>{t.repeatBtn}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-zinc-200 border-b border-zinc-200">
                    {basketItems.map(({ listing, qty }) => {
                      const pricing = getUnitPriceForQty(listing, qty);
                      const bnItem =
                        lang === "bn" ? LISTING_BN[listing.id] : undefined;
                      return (
                        <li key={listing.id} className="py-4 first:pt-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm font-semibold text-zinc-900">
                                {bnItem?.title || listing.title}
                              </h3>
                              <p className="mt-0.5 text-xs text-zinc-500">
                                {listing.sellerName} ·{" "}
                                {bnItem?.gradeLabel || listing.gradeLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeBasketItem(listing.id)}
                              aria-label={`Remove ${listing.title}`}
                              className="p-1.5 text-zinc-400 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md border border-zinc-300 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateBasketQty(listing.id, qty - 1)
                                }
                                aria-label="Decrease item quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-zinc-600 hover:text-zinc-950"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-9 text-center font-mono text-xs font-medium tabular-nums text-zinc-900">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateBasketQty(
                                    listing.id,
                                    Math.min(listing.stockQty, qty + 1)
                                  )
                                }
                                aria-label="Increase item quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-zinc-600 hover:text-zinc-950"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900">
                              {formatBdt(pricing.discountedUnitBdt * qty)}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="space-y-2">
                    <label
                      htmlFor="pickup-responsibility"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                    >
                      {t.logisticsLabel}
                    </label>
                    <select
                      id="pickup-responsibility"
                      value={pickupMode}
                      onChange={(e) =>
                        setPickupMode(e.target.value as PickupResponsibility)
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                    >
                      <option value="shoshyo-van">
                        {lang === "bn"
                          ? "শস্য ভ্যান পিকআপ (খামার থেকে সরাসরি)"
                          : "SHOSHYO Scheduled Van (Farm-Gate Pickup → Buyer)"}
                      </option>
                      <option value="hub-dropoff">
                        {lang === "bn"
                          ? "কৃষক উপজেলা কেন্দ্রে জমা দেবেন (-৩৫% পরিবহন খরচ)"
                          : "Farmer Drops at Upazila Hub (-35% Logistics Fee)"}
                      </option>
                      <option value="supplier-freight">
                        {lang === "bn"
                          ? "উপকরণ সরবরাহকারী যৌথ পরিবহন (-৫০% খরচ)"
                          : "Input Supplier Shared Freight (-50% Logistics Fee)"}
                      </option>
                    </select>
                  </div>

                  <dl className="space-y-2 border-t border-zinc-200 pt-4 text-sm">
                    <div className="flex justify-between text-zinc-600">
                      <dt>{t.farmGateShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(totals.farmGateBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <dt>{t.commissionShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(totals.commissionBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <dt>{t.logisticsShare}</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatBdt(totals.logisticsBdt)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-semibold text-zinc-900">
                      <dt>{t.totalPayable}</dt>
                      <dd className="font-mono tabular-nums text-[#1B4332]">
                        {formatBdt(totals.totalBdt)}
                      </dd>
                    </div>
                  </dl>

                  <form
                    onSubmit={handleCheckout}
                    className="space-y-3 border-t border-zinc-200 pt-5"
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {t.checkoutTitle}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="buyer-role"
                          className="block text-xs font-medium text-zinc-700"
                        >
                          {t.buyingAs}
                        </label>
                        <select
                          id="buyer-role"
                          value={buyerRole}
                          onChange={(e) =>
                            setBuyerRole(
                              e.target.value as
                                | "Consumer"
                                | "Retailer"
                                | "Farmer"
                            )
                          }
                          className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-2.5 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                        >
                          <option value="Retailer">
                            {lang === "bn" ? "খুচরা দোকান" : "Retail Store"}
                          </option>
                          <option value="Consumer">
                            {lang === "bn" ? "সাধারণ ক্রেতা" : "Consumer"}
                          </option>
                          <option value="Farmer">
                            {lang === "bn" ? "কৃষক" : "Farmer"}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="payment-method"
                          className="block text-xs font-medium text-zinc-700"
                        >
                          {t.settlement}
                        </label>
                        <select
                          id="payment-method"
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(
                              e.target.value as
                                | "bKash Payment Upon Pickup"
                                | "bKash Merchant Escrow"
                                | "Harvest-Linked Input Offset"
                            )
                          }
                          className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-2.5 text-xs text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                        >
                          <option value="bKash Payment Upon Pickup">
                            {lang === "bn" ? "পিকআপে বিকাশ" : "bKash on Pickup"}
                          </option>
                          <option value="bKash Merchant Escrow">
                            {lang === "bn" ? "বিকাশ এসক্রো" : "bKash Escrow"}
                          </option>
                          <option value="Harvest-Linked Input Offset">
                            {lang === "bn"
                              ? "ফসল বিক্রিতে সমন্বয়"
                              : "Harvest-Linked Input Offset"}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-name"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.fullName}
                      </label>
                      <input
                        id="buyer-name"
                        type="text"
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder={
                          lang === "bn"
                            ? "যেমন: কাওরান বাজার ফ্রেশ মার্ট"
                            : "e.g. Karwan Bazar Fresh Mart"
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-phone"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.mobile}
                      </label>
                      <input
                        id="buyer-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="017XX-XXXXXX"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-address"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        {t.address}
                      </label>
                      <input
                        id="buyer-address"
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder={
                          lang === "bn"
                            ? "সাতমাথা বাজার, বগুড়া সদর"
                            : "Satmatha Bazar, Bogura Sadar"
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-white p-3 text-xs text-zinc-700">
                      <input
                        type="checkbox"
                        checked={requireScaleAndGradeCheck}
                        onChange={(e) =>
                          setRequireScaleAndGradeCheck(e.target.checked)
                        }
                        className="mt-0.5 h-4 w-4 accent-[#1B4332]"
                      />
                      <span>{t.qaCheck}</span>
                    </label>

                    {formError && (
                      <p className="text-xs font-medium text-red-700">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-2 min-h-11 w-full rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      {t.confirmBtn}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
