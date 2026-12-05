import type { StaticImageData } from "next/image";
import produceTomatoesImg from "@/src/assets/images/produce_fresh_tomatoes_1796474341724.jpg";
import produceRiceImg from "@/src/assets/images/produce_golden_rice_1796474340986.jpg";
import inputSeedsImg from "@/src/assets/images/input_organic_seeds_1796474343831.jpg";
import inputFertilizerImg from "@/src/assets/images/input_bio_fertilizer_1796474342945.jpg";
import produceMangoesImg from "@/src/assets/images/produce_mango_crates_1796474342288.jpg";

export type Category =
  | "Fresh Produce"
  | "Grains & Pulses"
  | "Seeds & Inputs"
  | "Soil & Nutrition";

export type SellerRole = "Farmer" | "Input Supplier" | "Retail Cooperative";

export type CurrencyCode = "BDT" | "USD";

export interface BulkTier {
  minQty: number;
  label: string;
  discountPercent: number;
}

export interface MarketplaceListing {
  id: string;
  title: string;
  category: Category;
  sellerName: string;
  sellerRole: SellerRole;
  originRegion: string;
  unit: string;
  farmGatePriceBdt: number;
  platformLogisticsBdt: number;
  retailBenchmarkBdt: number;
  stockQty: number;
  harvestOrBatchNote: string;
  description: string;
  image?: StaticImageData;
  visualKind?: "irrigation";
  bulkTiers: BulkTier[];
}

export interface MarketRateRow {
  id: string;
  commodity: string;
  grade: string;
  unit: string;
  farmGateBdt: number;
  wholesaleBdt: number;
  retailBdt: number;
  origin: string;
  supplyState: "Abundant" | "Steady" | "Seasonal";
}

export const INITIAL_LISTINGS: MarketplaceListing[] = [
  {
    id: "lot-tomato-01",
    title: "Heirloom Vine Tomatoes & Green Chilies",
    category: "Fresh Produce",
    sellerName: "Bogura Growers Collective",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    unit: "kg",
    farmGatePriceBdt: 58,
    platformLogisticsBdt: 7,
    retailBenchmarkBdt: 92,
    stockQty: 640,
    harvestOrBatchNote: "Harvested within 24 hrs",
    description:
      "Hand-picked field-ripened heirloom tomatoes paired with crisp local green chilies, packed in ventilated bamboo crates without cold-storage delay.",
    image: produceTomatoesImg,
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Crate (20–99 kg)", discountPercent: 8 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 14 },
    ],
  },
  {
    id: "lot-rice-02",
    title: "Aromatic Long-Grain Golden Rice",
    category: "Grains & Pulses",
    sellerName: "Dinajpur Paddy Millers",
    sellerRole: "Retail Cooperative",
    originRegion: "Dinajpur, Rangpur",
    unit: "25 kg sack",
    farmGatePriceBdt: 2050,
    platformLogisticsBdt: 130,
    retailBenchmarkBdt: 2580,
    stockQty: 185,
    harvestOrBatchNote: "Single-mill Aman crop",
    description:
      "Aged aromatic long-grain rice milled directly at source in Dinajpur. Sealed in breathable woven burlap sacks with batch moisture verified below 13%.",
    image: produceRiceImg,
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–4)", discountPercent: 0 },
      { minQty: 5, label: "Storefront Lot (5–19)", discountPercent: 6 },
      { minQty: 20, label: "Bulk Pallet (20+)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-seeds-03",
    title: "Hybrid Maize & Vegetable Seed Pack",
    category: "Seeds & Inputs",
    sellerName: "Barind Agri-Input House",
    sellerRole: "Input Supplier",
    originRegion: "Gazipur, Dhaka",
    unit: "1 kg pack",
    farmGatePriceBdt: 410,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 540,
    stockQty: 310,
    harvestOrBatchNote: "94% germination tested",
    description:
      "Certified high-yield hybrid maize and seasonal vegetable seed bundle sealed in moisture-barrier kraft pouches with sowing depth and spacing guides.",
    image: inputSeedsImg,
    bulkTiers: [
      { minQty: 1, label: "Smallholder (1–9 kg)", discountPercent: 0 },
      { minQty: 10, label: "Co-op Bundle (10–49 kg)", discountPercent: 7 },
      { minQty: 50, label: "Dealer Pack (50+ kg)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-compost-04",
    title: "Enriched Organic Vermicompost Bio-Fertilizer",
    category: "Soil & Nutrition",
    sellerName: "Mymensingh Bio-Soil Works",
    sellerRole: "Input Supplier",
    originRegion: "Mymensingh",
    unit: "5 kg bag",
    farmGatePriceBdt: 165,
    platformLogisticsBdt: 20,
    retailBenchmarkBdt: 245,
    stockQty: 520,
    harvestOrBatchNote: "Lab-tested NPK balance",
    description:
      "Fine-screened organic vermicompost rich in beneficial soil microbes and humic matter. Improves water retention and root uptake across vegetable beds.",
    image: inputFertilizerImg,
    bulkTiers: [
      { minQty: 1, label: "Plot Bag (1–9 bags)", discountPercent: 0 },
      { minQty: 10, label: "Acre Supply (10–49 bags)", discountPercent: 9 },
      { minQty: 50, label: "Farm Tonnage (50+ bags)", discountPercent: 15 },
    ],
  },
  {
    id: "lot-mango-05",
    title: "Tree-Ripened Himsagar Mango Crate",
    category: "Fresh Produce",
    sellerName: "Chapainawabganj Orchard Guild",
    sellerRole: "Farmer",
    originRegion: "Chapainawabganj",
    unit: "10 kg crate",
    farmGatePriceBdt: 920,
    platformLogisticsBdt: 85,
    retailBenchmarkBdt: 1350,
    stockQty: 140,
    harvestOrBatchNote: "Carbide-free orchard lot",
    description:
      "Naturally matured Himsagar mangoes packed in slatted pine harvest crates with protective leaf cushioning. Direct orchard dispatch for retailers and households.",
    image: produceMangoesImg,
    bulkTiers: [
      { minQty: 1, label: "Household (1–4 crates)", discountPercent: 0 },
      { minQty: 5, label: "Retailer (5–24 crates)", discountPercent: 7 },
      { minQty: 25, label: "Wholesale (25+ crates)", discountPercent: 13 },
    ],
  },
  {
    id: "lot-drip-06",
    title: "Gravity-Fed Micro Drip Irrigation Kit (0.25 Acre)",
    category: "Seeds & Inputs",
    sellerName: "Jashore Field Engineering",
    sellerRole: "Input Supplier",
    originRegion: "Jashore, Khulna",
    unit: "complete kit",
    farmGatePriceBdt: 3450,
    platformLogisticsBdt: 150,
    retailBenchmarkBdt: 4400,
    stockQty: 68,
    harvestOrBatchNote: "UV-stabilized 16mm tubing",
    description:
      "Complete low-pressure drip irrigation layout including inline emitters, screen filter, main manifold, and shut-off valves tailored for smallholder vegetable rows.",
    visualKind: "irrigation",
    bulkTiers: [
      { minQty: 1, label: "Single Plot (1–2 kits)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Farm (3–9 kits)", discountPercent: 8 },
      { minQty: 10, label: "Co-op Order (10+ kits)", discountPercent: 14 },
    ],
  },
];

export const MARKET_RATES: MarketRateRow[] = [
  {
    id: "rate-1",
    commodity: "Aromatic Golden Rice (BRRI-50)",
    grade: "Grade A · Milled",
    unit: "kg",
    farmGateBdt: 82,
    wholesaleBdt: 88,
    retailBdt: 104,
    origin: "Dinajpur",
    supplyState: "Abundant",
  },
  {
    id: "rate-2",
    commodity: "Heirloom Field Tomatoes",
    grade: "Grade A · Fresh",
    unit: "kg",
    farmGateBdt: 58,
    wholesaleBdt: 65,
    retailBdt: 92,
    origin: "Bogura",
    supplyState: "Steady",
  },
  {
    id: "rate-3",
    commodity: "Himsagar Orchard Mango",
    grade: "Export Select",
    unit: "kg",
    farmGateBdt: 92,
    wholesaleBdt: 101,
    retailBdt: 135,
    origin: "Chapainawabganj",
    supplyState: "Seasonal",
  },
  {
    id: "rate-4",
    commodity: "Red Lentil (Mosur Dal)",
    grade: "Cleaned Split",
    unit: "kg",
    farmGateBdt: 118,
    wholesaleBdt: 126,
    retailBdt: 148,
    origin: "Faridpur",
    supplyState: "Steady",
  },
  {
    id: "rate-5",
    commodity: "Organic Vermicompost",
    grade: "Sieved 2mm",
    unit: "5 kg",
    farmGateBdt: 165,
    wholesaleBdt: 185,
    retailBdt: 245,
    origin: "Mymensingh",
    supplyState: "Abundant",
  },
  {
    id: "rate-6",
    commodity: "Hybrid Maize Seed",
    grade: "Certified F1",
    unit: "kg",
    farmGateBdt: 410,
    wholesaleBdt: 435,
    retailBdt: 540,
    origin: "Gazipur",
    supplyState: "Steady",
  },
];

const BDT_PER_USD = 120;

export function formatCurrency(amountBdt: number, currency: CurrencyCode): string {
  if (currency === "USD") {
    const usd = amountBdt / BDT_PER_USD;
    return `$${usd.toFixed(2)}`;
  }
  return `৳${Math.round(amountBdt).toLocaleString("en-US")}`;
}

export function getUnitPriceForQty(
  listing: MarketplaceListing,
  qty: number
): {
  baseUnitBdt: number;
  discountPercent: number;
  discountedUnitBdt: number;
  activeTierLabel: string;
} {
  const baseUnitBdt = listing.farmGatePriceBdt + listing.platformLogisticsBdt;
  let activeTier = listing.bulkTiers[0];
  for (const tier of listing.bulkTiers) {
    if (qty >= tier.minQty) {
      activeTier = tier;
    }
  }
  const discountedUnitBdt = Math.round(
    baseUnitBdt * (1 - activeTier.discountPercent / 100)
  );
  return {
    baseUnitBdt,
    discountPercent: activeTier.discountPercent,
    discountedUnitBdt,
    activeTierLabel: activeTier.label,
  };
}
