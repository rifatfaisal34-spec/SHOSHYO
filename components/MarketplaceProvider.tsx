"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  type ReactNode,
} from "react";
import {
  INITIAL_LISTINGS,
  INITIAL_PILOT_TRANSACTIONS,
  RESEARCH_QUOTES,
  type MarketplaceListing,
  type PilotTransaction,
  type ResearchQuote,
} from "@/lib/marketplace-data";
import { LISTING_BN, type Language } from "@/lib/i18n";

export interface BasketItem {
  listing: MarketplaceListing;
  qty: number;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  buyerName: string;
  buyerRole: "Consumer" | "Retailer" | "Farmer";
  deliveryAddress: string;
  paymentMethod:
    | "bKash Payment Upon Pickup"
    | "bKash Merchant Escrow"
    | "Harvest-Linked Input Offset";
  pickupMode: "shoshyo-van" | "hub-dropoff" | "supplier-freight";
  qaVerified: boolean;
  farmGateTotalBdt: number;
  commissionTotalBdt: number;
  logisticsTotalBdt: number;
  totalBdt: number;
  itemCount: number;
  items: BasketItem[];
}

interface MarketplaceContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  listings: MarketplaceListing[];
  addListing: (listing: MarketplaceListing) => void;
  basketItems: BasketItem[];
  isBasketOpen: boolean;
  setIsBasketOpen: (open: boolean) => void;
  addToBasket: (listing: MarketplaceListing, qty?: number) => void;
  updateBasketQty: (listingId: string, nextQty: number) => void;
  removeBasketItem: (listingId: string) => void;
  clearBasket: () => void;
  totalBasketUnits: number;
  toastMessage: string | null;
  dismissToast: () => void;
  orderHistory: ConfirmedOrder[];
  recordCompletedOrder: (order: ConfirmedOrder) => void;
  repeatOrder: (order: ConfirmedOrder) => void;
  pilotTransactions: PilotTransaction[];
  addPilotTransaction: (tx: PilotTransaction) => void;
  researchQuotes: ResearchQuote[];
  addResearchQuote: (q: ResearchQuote) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const INITIAL_ORDER_HISTORY: ConfirmedOrder[] = [
  {
    orderNumber: "SH-1042",
    createdAt: "2026-12-03",
    buyerName: "Satmatha Retail Cooperative",
    buyerRole: "Retailer",
    deliveryAddress: "Satmatha Bazar, Bogura",
    paymentMethod: "bKash Payment Upon Pickup",
    pickupMode: "shoshyo-van",
    qaVerified: true,
    farmGateTotalBdt: 4800,
    commissionTotalBdt: 216,
    logisticsTotalBdt: 400,
    totalBdt: 5416,
    itemCount: 100,
    items: [
      {
        listing: INITIAL_LISTINGS[0],
        qty: 100,
      },
    ],
  },
];

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [listings, setListings] =
    useState<MarketplaceListing[]>(INITIAL_LISTINGS);
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [orderHistory, setOrderHistory] =
    useState<ConfirmedOrder[]>(INITIAL_ORDER_HISTORY);
  const [pilotTransactions, setPilotTransactions] = useState<
    PilotTransaction[]
  >(INITIAL_PILOT_TRANSACTIONS);
  const [researchQuotes, setResearchQuotes] =
    useState<ResearchQuote[]>(RESEARCH_QUOTES);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "bn" : "en"));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const totalBasketUnits = useMemo(
    () => basketItems.reduce((sum, item) => sum + item.qty, 0),
    [basketItems]
  );

  const addListing = (listing: MarketplaceListing) => {
    setListings((prev) => [listing, ...prev]);
  };

  const addToBasket = (listing: MarketplaceListing, qty = 1) => {
    setBasketItems((prev) => {
      const existing = prev.find((i) => i.listing.id === listing.id);
      if (existing) {
        return prev.map((i) =>
          i.listing.id === listing.id
            ? { ...i, qty: Math.min(listing.stockQty, i.qty + qty) }
            : i
        );
      }
      return [...prev, { listing, qty: Math.min(listing.stockQty, qty) }];
    });
    const localizedTitle =
      lang === "bn" ? LISTING_BN[listing.id]?.title || listing.title : listing.title;
    setToastMessage(
      lang === "bn"
        ? `ব্যাগে যোগ হয়েছে: ${localizedTitle} (${qty})`
        : `Added ${qty} × ${listing.title} to basket`
    );
    setTimeout(() => {
      setToastMessage((curr) =>
        curr?.includes(listing.title) ? null : curr
      );
    }, 3200);
  };

  const updateBasketQty = (listingId: string, nextQty: number) => {
    if (nextQty <= 0) {
      setBasketItems((prev) =>
        prev.filter((i) => i.listing.id !== listingId)
      );
      return;
    }
    setBasketItems((prev) =>
      prev.map((i) =>
        i.listing.id === listingId ? { ...i, qty: nextQty } : i
      )
    );
  };

  const removeBasketItem = (listingId: string) => {
    setBasketItems((prev) => prev.filter((i) => i.listing.id !== listingId));
  };

  const clearBasket = () => {
    setBasketItems([]);
  };

  const recordCompletedOrder = (order: ConfirmedOrder) => {
    setOrderHistory((prev) => [order, ...prev]);
    const summaryLabel =
      order.items.length === 1
        ? `${order.items[0].listing.title} (${order.items[0].qty} ${order.items[0].listing.unit})`
        : `${order.items.length} mixed agricultural lots (${order.itemCount} units)`;
    const ratePct =
      order.farmGateTotalBdt > 0
        ? Number(
            (
              (order.commissionTotalBdt / order.farmGateTotalBdt) *
              100
            ).toFixed(1)
          )
        : 4.5;
    setPilotTransactions((prev) => [
      {
        id: order.orderNumber,
        date: order.createdAt,
        upazila: order.items[0]?.listing.upazila || "Bogura Sadar",
        cropOrInput: summaryLabel,
        sellerName:
          order.items[0]?.listing.sellerName || "SHOSHYO Producer Group",
        buyerName: order.buyerName,
        grossValueBdt: order.farmGateTotalBdt,
        commissionRatePct: ratePct,
        commissionRevenueBdt: order.commissionTotalBdt,
        logisticsCostBdt: order.logisticsTotalBdt,
        paymentChannel: "bKash on Pickup",
        qaStatus: "Weight & Grade A Verified",
        stakeholderFeedback: `${order.buyerRole} verified order via ${order.paymentMethod}.`,
      },
      ...prev,
    ]);
  };

  const repeatOrder = (order: ConfirmedOrder) => {
    setBasketItems(order.items);
    setIsBasketOpen(true);
    setToastMessage(
      lang === "bn"
        ? `পূর্বের অর্ডার #${order.orderNumber} ঝুড়িতে লোড হয়েছে`
        : `Loaded repeat order #${order.orderNumber} into basket`
    );
    setTimeout(() => {
      setToastMessage((curr) =>
        curr?.includes(order.orderNumber) ? null : curr
      );
    }, 3000);
  };

  const addPilotTransaction = (tx: PilotTransaction) => {
    setPilotTransactions((prev) => [tx, ...prev]);
  };

  const addResearchQuote = (q: ResearchQuote) => {
    setResearchQuotes((prev) => [q, ...prev]);
  };

  return (
    <MarketplaceContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        listings,
        addListing,
        basketItems,
        isBasketOpen,
        setIsBasketOpen,
        addToBasket,
        updateBasketQty,
        removeBasketItem,
        clearBasket,
        totalBasketUnits,
        toastMessage,
        dismissToast: () => setToastMessage(null),
        orderHistory,
        recordCompletedOrder,
        repeatOrder,
        pilotTransactions,
        addPilotTransaction,
        researchQuotes,
        addResearchQuote,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used within MarketplaceProvider");
  }
  return ctx;
}
