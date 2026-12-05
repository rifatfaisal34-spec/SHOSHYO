"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, Trash2, CheckCircle2 } from "lucide-react";
import {
  type CurrencyCode,
  type MarketplaceListing,
  formatCurrency,
  getUnitPriceForQty,
} from "@/lib/marketplace-data";

export interface BasketItem {
  listing: MarketplaceListing;
  qty: number;
}

interface ConfirmedOrder {
  orderNumber: string;
  buyerName: string;
  buyerRole: string;
  deliveryAddress: string;
  paymentMethod: string;
  totalBdt: number;
  itemCount: number;
}

interface BasketDrawerProps {
  isOpen: boolean;
  items: BasketItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (listingId: string, nextQty: number) => void;
  onRemoveItem: (listingId: string) => void;
  onClearBasket: () => void;
}

export function BasketDrawer({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBasket,
}: BasketDrawerProps) {
  const [buyerName, setBuyerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [buyerRole, setBuyerRole] = useState<
    "Consumer" | "Retailer" | "Farmer"
  >("Consumer");
  const [paymentMethod, setPaymentMethod] = useState<
    "Cash on Delivery" | "Direct Bank / MFS"
  >("Cash on Delivery");
  const [formError, setFormError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const totals = items.reduce(
    (acc, item) => {
      const pricing = getUnitPriceForQty(item.listing, item.qty);
      const farmGatePart =
        Math.round(
          item.listing.farmGatePriceBdt *
            (1 - pricing.discountPercent / 100)
        ) * item.qty;
      const lineTotal = pricing.discountedUnitBdt * item.qty;
      const logisticsPart = Math.max(0, lineTotal - farmGatePart);
      return {
        farmGateBdt: acc.farmGateBdt + farmGatePart,
        logisticsBdt: acc.logisticsBdt + logisticsPart,
        totalBdt: acc.totalBdt + lineTotal,
        count: acc.count + item.qty,
      };
    },
    { farmGateBdt: 0, logisticsBdt: 0, totalBdt: 0, count: 0 }
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !phone.trim() || !deliveryAddress.trim()) {
      setFormError("Please enter your name, phone number, and delivery address.");
      return;
    }
    setFormError("");
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderNumber: `SH-${randomCode}`,
      buyerName: buyerName.trim(),
      buyerRole,
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
      totalBdt: totals.totalBdt,
      itemCount: totals.count,
    });
    onClearBasket();
    setBuyerName("");
    setPhone("");
    setDeliveryAddress("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            onClick={onClose}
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
                  Direct Order Basket
                </h2>
                <p className="font-mono text-xs tabular-nums text-zinc-500">
                  {totals.count} {totals.count === 1 ? "unit" : "units"} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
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
                      Order #{confirmedOrder.orderNumber} Confirmed
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Dispatch request routed directly to producer collectives.
                    Confirmation summary for{" "}
                    <span className="font-medium text-zinc-900">
                      {confirmedOrder.buyerName}
                    </span>{" "}
                    ({confirmedOrder.buyerRole}):
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
                    <div className="flex justify-between">
                      <dt>Total Units</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {confirmedOrder.itemCount}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Payment Terms</dt>
                      <dd className="text-zinc-900">
                        {confirmedOrder.paymentMethod}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Delivery Destination</dt>
                      <dd className="max-w-[60%] text-right text-zinc-900">
                        {confirmedOrder.deliveryAddress}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-zinc-100 pt-2 text-sm font-semibold text-zinc-900">
                      <dt>Total Payable</dt>
                      <dd className="font-mono tabular-nums">
                        {formatCurrency(confirmedOrder.totalBdt, currency)}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      onClose();
                    }}
                    className="mt-5 w-full rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#143326]"
                  >
                    Return to Marketplace
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-[family-name:var(--font-display)] text-lg font-medium text-zinc-900">
                    Your basket is empty
                  </p>
                  <p className="mt-2 text-sm text-zinc-500">
                    Select fresh produce, grains, or farming inputs from the
                    marketplace to view transparent farm-gate checkout totals.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-zinc-200 border-b border-zinc-200">
                    {items.map(({ listing, qty }) => {
                      const pricing = getUnitPriceForQty(listing, qty);
                      return (
                        <li key={listing.id} className="py-4 first:pt-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm font-semibold text-zinc-900">
                                {listing.title}
                              </h3>
                              <p className="mt-0.5 text-xs text-zinc-500">
                                {listing.sellerName} ·{" "}
                                {formatCurrency(
                                  pricing.discountedUnitBdt,
                                  currency
                                )}{" "}
                                / {listing.unit}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(listing.id)}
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
                                  onUpdateQty(listing.id, qty - 1)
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
                                  onUpdateQty(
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
                              {formatCurrency(
                                pricing.discountedUnitBdt * qty,
                                currency
                              )}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-600">
                      <dt>Producer Farm-Gate Share</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatCurrency(totals.farmGateBdt, currency)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <dt>Direct Transport &amp; Crate Handling</dt>
                      <dd className="font-mono tabular-nums text-zinc-900">
                        {formatCurrency(totals.logisticsBdt, currency)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-semibold text-zinc-900">
                      <dt>Total Payable</dt>
                      <dd className="font-mono tabular-nums text-[#1B4332]">
                        {formatCurrency(totals.totalBdt, currency)}
                      </dd>
                    </div>
                  </dl>

                  <form
                    onSubmit={handleCheckout}
                    className="space-y-3 border-t border-zinc-200 pt-5"
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Buyer Verification &amp; Dispatch
                    </h3>

                    <div>
                      <label
                        htmlFor="buyer-role"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Buying As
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
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                      >
                        <option value="Consumer">Consumer / Household</option>
                        <option value="Retailer">Retail Store / Vendor</option>
                        <option value="Farmer">Farmer / Producer Co-op</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-name"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Full Name or Storefront
                      </label>
                      <input
                        id="buyer-name"
                        type="text"
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="e.g. Tariq Hasan"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-phone"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="buyer-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 17XX-XXXXXX"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-address"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Delivery District &amp; Street Address
                      </label>
                      <input
                        id="buyer-address"
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="House 14, Road 6, Dhanmondi, Dhaka"
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="payment-method"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Payment Method
                      </label>
                      <select
                        id="payment-method"
                        value={paymentMethod}
                        onChange={(e) =>
                          setPaymentMethod(
                            e.target.value as
                              | "Cash on Delivery"
                              | "Direct Bank / MFS"
                          )
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#1B4332] focus:outline-none"
                      >
                        <option value="Cash on Delivery">
                          Cash on Delivery (COD)
                        </option>
                        <option value="Direct Bank / MFS">
                          Direct Bank / Mobile Financial Service
                        </option>
                      </select>
                    </div>

                    {formError && (
                      <p className="text-xs font-medium text-red-700">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-2 min-h-11 w-full rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      Confirm Direct Order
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
