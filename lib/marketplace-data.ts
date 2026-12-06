import type { StaticImageData } from "next/image";

export type Category =
  | "Fresh Produce"
  | "Grains & Pulses"
  | "Seeds & Seedlings"
  | "Pesticides & Crop Protection"
  | "Fertilizers & Soil Nutrition"
  | "Farming Equipment";

export const HARVEST_CATEGORIES: Category[] = [
  "Fresh Produce",
  "Grains & Pulses",
];

export const INPUT_CATEGORIES: Category[] = [
  "Seeds & Seedlings",
  "Pesticides & Crop Protection",
  "Fertilizers & Soil Nutrition",
  "Farming Equipment",
];

export type VisualKind =
  | "produce"
  | "irrigation"
  | "bioprotect"
  | "seeds"
  | "pesticide"
  | "fertilizer"
  | "equipment";

export type SellerRole = "Farmer" | "Input Supplier" | "Retail Cooperative";

export type PickupResponsibility =
  | "shoshyo-van"
  | "hub-dropoff"
  | "supplier-freight";

export interface BulkTier {
  minQty: number;
  label: string;
  discountPercent: number;
}

export type BangladeshDivision =
  | "Dhaka"
  | "Chattogram"
  | "Rajshahi"
  | "Khulna"
  | "Rangpur"
  | "Sylhet"
  | "Barishal"
  | "Mymensingh";

export const BANGLADESH_DIVISIONS: BangladeshDivision[] = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Rangpur",
  "Sylhet",
  "Barishal",
  "Mymensingh",
];

export interface MarketplaceListing {
  id: string;
  title: string;
  category: Category;
  sellerName: string;
  sellerRole: SellerRole;
  division: BangladeshDivision;
  originRegion: string;
  upazila: string;
  unit: string;
  unitWeightKg: number;
  farmGatePriceBdt: number;
  platformLogisticsBdt: number;
  retailBenchmarkBdt: number;
  stockQty: number;
  gradeLabel: string;
  harvestOrBatchNote: string;
  description: string;
  image?: StaticImageData | string;
  visualKind?: VisualKind;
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

export interface PilotTransaction {
  id: string;
  date: string;
  upazila: string;
  cropOrInput: string;
  sellerName: string;
  buyerName: string;
  grossValueBdt: number;
  commissionRatePct: number;
  commissionRevenueBdt: number;
  logisticsCostBdt: number;
  paymentChannel: "bKash on Pickup" | "bKash Merchant Escrow";
  qaStatus: "Weight & Grade A Verified" | "Batch Moisture & Weight Checked";
  stakeholderFeedback: string;
}

export interface ResearchQuote {
  id: string;
  speaker: string;
  role: string;
  location: string;
  quote: string;
  metricTakeaway: string;
}

export interface ImplementationPhase {
  phaseNumber: number;
  title: string;
  status: "Completed" | "Active Pilot" | "Next" | "Planned";
  objective: string;
  deliverables: string[];
  exitGate: string;
}

export const INITIAL_LISTINGS: MarketplaceListing[] = [
  // ==========================================================
  // PART 1: WHAT FARMERS SELL (All 8 Divisions of Bangladesh)
  // ==========================================================
  {
    id: "lot-brinjal-01",
    title: "Brinjal",
    category: "Fresh Produce",
    sellerName: "Jamalpur Growers Collective",
    sellerRole: "Farmer",
    division: "Mymensingh",
    originRegion: "Jamalpur, Mymensingh",
    upazila: "Islampur",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 48,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 115,
    stockQty: 720,
    gradeLabel: "Grade A · Zero Borer",
    harvestOrBatchNote: "Morning charland harvest",
    description:
      "Brinjal (গোল বেগুন) picked at morning harvest in Jamalpur, weighed at farm gate and packed in ventilated bamboo baskets with instant bKash payment on pickup.",
    image: "/assets/aistudio/brinjal_f5f14aa7.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Jhuri (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-sheem-02",
    title: "Country Beans",
    category: "Fresh Produce",
    sellerName: "Satmail–Barinagar Krishi Cluster",
    sellerRole: "Farmer",
    division: "Khulna",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
    unit: "40 kg basket",
    unitWeightKg: 40,
    farmGatePriceBdt: 1840,
    platformLogisticsBdt: 110,
    retailBenchmarkBdt: 4600,
    stockQty: 52,
    gradeLabel: "Grade A · Morning Harvest",
    harvestOrBatchNote: "Direct Jashore corridor dispatch",
    description:
      "Country beans (শিম) sorted into 40 kg bamboo baskets, bypassing multi-layer aratdar markups between district wholesale and urban retail.",
    image: "/assets/aistudio/bean_164b0134.jpg",
    bulkTiers: [
      { minQty: 1, label: "Single Basket (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Market Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-phulkopi-16",
    title: "Cauliflower",
    category: "Fresh Produce",
    sellerName: "Singair Krishi Cluster",
    sellerRole: "Farmer",
    division: "Dhaka",
    originRegion: "Manikganj, Dhaka",
    upazila: "Singair",
    unit: "piece",
    unitWeightKg: 1,
    farmGatePriceBdt: 40,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 60,
    stockQty: 640,
    gradeLabel: "Grade A · Tight Curd",
    harvestOrBatchNote: "Morning field cut",
    description:
      "Cauliflower (ফুলকপি) trimmed with protective outer leaves and counted directly at farm gate in Singair.",
    image: "/assets/commons/cauliflower.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–24 pcs)", discountPercent: 0 },
      { minQty: 25, label: "Retail Lot (25–99 pcs)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ pcs)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-chilli-tomato-03",
    title: "Green Chilli",
    category: "Fresh Produce",
    sellerName: "Shibganj Krishi Cluster",
    sellerRole: "Farmer",
    division: "Rajshahi",
    originRegion: "Bogura, Rajshahi",
    upazila: "Shibganj",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 78,
    platformLogisticsBdt: 5,
    retailBenchmarkBdt: 120,
    stockQty: 480,
    gradeLabel: "Grade A · Scale Checked",
    harvestOrBatchNote: "Picked before 8:00 AM",
    description:
      "Green chillies (কাঁচা মরিচ) sorted into ventilated bamboo baskets with zero dhorta weight deductions.",
    image: "/assets/aistudio/green_chili_868c2460.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-tomato-17",
    title: "Tomato",
    category: "Fresh Produce",
    sellerName: "Chandina Vegetable Growers",
    sellerRole: "Farmer",
    division: "Chattogram",
    originRegion: "Cumilla, Chattogram",
    upazila: "Chandina",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 82,
    platformLogisticsBdt: 6,
    retailBenchmarkBdt: 140,
    stockQty: 540,
    gradeLabel: "Grade A · Breaker Pink",
    harvestOrBatchNote: "Zero bruised bottom-layer packing",
    description:
      "Tomatoes (টমেটো) harvested in Cumilla and packed in shallow crates so bottom fruit never crushes in transit.",
    image: "/assets/aistudio/tomato_0e7fa465.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Crate (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-potato-potol-04",
    title: "Potato",
    category: "Fresh Produce",
    sellerName: "Munshiganj Char Farmers",
    sellerRole: "Farmer",
    division: "Dhaka",
    originRegion: "Munshiganj, Dhaka",
    upazila: "Munshiganj Sadar",
    unit: "50 kg sack",
    unitWeightKg: 50,
    farmGatePriceBdt: 2250,
    platformLogisticsBdt: 135,
    retailBenchmarkBdt: 4750,
    stockQty: 64,
    gradeLabel: "Grade A · Freshly Dug",
    harvestOrBatchNote: "Zero cold-storage delay",
    description:
      "Potatoes (আলু) harvested in Munshiganj, graded by size and packed in breathable 50 kg jute sacks.",
    image: "/assets/aistudio/potato_0f8284a1.jpg",
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Wholesale Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-potol-18",
    title: "Pointed Gourd",
    category: "Fresh Produce",
    sellerName: "Ishwardi Char Farmers",
    sellerRole: "Farmer",
    division: "Rajshahi",
    originRegion: "Pabna, Rajshahi",
    upazila: "Ishwardi",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 44,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 90,
    stockQty: 410,
    gradeLabel: "Grade A · Tender Flesh",
    harvestOrBatchNote: "Direct Pabna riverine dispatch",
    description:
      "Pointed gourds (পটল) picked in Pabna with firm skin and packed for direct buyer pickup.",
    image: "/assets/aistudio/potol_c5e08415.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-lau-19",
    title: "Bottle Gourd",
    category: "Fresh Produce",
    sellerName: "Sreemangal Valley Growers",
    sellerRole: "Farmer",
    division: "Sylhet",
    originRegion: "Moulvibazar, Sylhet",
    upazila: "Sreemangal",
    unit: "piece",
    unitWeightKg: 1.5,
    farmGatePriceBdt: 32,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 90,
    stockQty: 390,
    gradeLabel: "Grade A · 1.5 kg Avg",
    harvestOrBatchNote: "Early morning trellis pick",
    description:
      "Bottle gourds (লাউ) harvested on trellises in Sylhet and dispatched directly from the farm.",
    image: "/assets/aistudio/gourd_bdba8c4b.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 pcs)", discountPercent: 0 },
      { minQty: 20, label: "Retailer Lot (20–79 pcs)", discountPercent: 6 },
      { minQty: 80, label: "Wholesale (80+ pcs)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-onion-20",
    title: "Onion",
    category: "Fresh Produce",
    sellerName: "Sujanagar Onion Farmers",
    sellerRole: "Farmer",
    division: "Rajshahi",
    originRegion: "Pabna, Rajshahi",
    upazila: "Sujanagar",
    unit: "50 kg sack",
    unitWeightKg: 50,
    farmGatePriceBdt: 2450,
    platformLogisticsBdt: 130,
    retailBenchmarkBdt: 3300,
    stockQty: 90,
    gradeLabel: "Grade A · Dry Cured",
    harvestOrBatchNote: "Direct Pabna curing shed",
    description:
      "Onions (পেঁয়াজ) cured at farm gate in Sujanagar and packed in ventilated mesh and jute sacks for direct buyer pickup.",
    image: "/assets/aistudio/onion_cfdaffb4.jpg",
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–4)", discountPercent: 0 },
      { minQty: 5, label: "Retailer Lot (5–14)", discountPercent: 5 },
      { minQty: 15, label: "Wholesale (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-pumpkin-21",
    title: "Pumpkin",
    category: "Fresh Produce",
    sellerName: "Bakerganj Char Growers",
    sellerRole: "Farmer",
    division: "Barishal",
    originRegion: "Barishal",
    upazila: "Bakerganj",
    unit: "piece",
    unitWeightKg: 3,
    farmGatePriceBdt: 78,
    platformLogisticsBdt: 8,
    retailBenchmarkBdt: 130,
    stockQty: 310,
    gradeLabel: "Grade A · 3 kg Avg",
    harvestOrBatchNote: "Sun-cured char harvest",
    description:
      "Pumpkins (মিষ্টি কুমড়া) harvested along Barishal riverbanks and stacked for direct truck pickup.",
    image: "/assets/aistudio/pumpkin_d777c34c.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 pcs)", discountPercent: 0 },
      { minQty: 20, label: "Retailer Lot (20–79 pcs)", discountPercent: 6 },
      { minQty: 80, label: "Wholesale (80+ pcs)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-bittergourd-22",
    title: "Bitter Gourd",
    category: "Fresh Produce",
    sellerName: "Shibpur Vegetable Cluster",
    sellerRole: "Farmer",
    division: "Dhaka",
    originRegion: "Narsingdi, Dhaka",
    upazila: "Shibpur",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 54,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 110,
    stockQty: 360,
    gradeLabel: "Grade A · Morning Pick",
    harvestOrBatchNote: "Sorted at Shibpur hub",
    description:
      "Bitter gourds (করলা) harvested in Shibpur, graded by size and packed in breathable crates.",
    image: "/assets/aistudio/bitter_gourd_fcd1290f.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-kakrol-23",
    title: "Spiny Gourd",
    category: "Fresh Produce",
    sellerName: "Bijoynagar Hill Growers",
    sellerRole: "Farmer",
    division: "Chattogram",
    originRegion: "Brahmanbaria, Chattogram",
    upazila: "Bijoynagar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 52,
    platformLogisticsBdt: 5,
    retailBenchmarkBdt: 95,
    stockQty: 290,
    gradeLabel: "Grade A · Direct Pick",
    harvestOrBatchNote: "Brahmanbaria morning dispatch",
    description:
      "Spiny gourds (কাঁকরোল) picked in Bijoynagar and dispatched in shallow crates on the Dhaka–Chattogram route.",
    image: "/assets/aistudio/kakrol_7d55b3ec.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-capsicum-24",
    title: "Capsicum",
    category: "Fresh Produce",
    sellerName: "Kapasia Polyhouse Guild",
    sellerRole: "Farmer",
    division: "Dhaka",
    originRegion: "Gazipur, Dhaka",
    upazila: "Kapasia",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 145,
    platformLogisticsBdt: 8,
    retailBenchmarkBdt: 240,
    stockQty: 190,
    gradeLabel: "Grade A · Shade-Net Grown",
    harvestOrBatchNote: "Packed in cushioned crates",
    description:
      "Capsicum (ক্যাপসিকাম) harvested under shade nets in Kapasia and packed carefully for urban retailers.",
    image: "/assets/aistudio/capsicum_ed18ac90.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–9 kg)", discountPercent: 0 },
      { minQty: 10, label: "Retail Lot (10–49 kg)", discountPercent: 6 },
      { minQty: 50, label: "Wholesale (50+ kg)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-lemon-25",
    title: "Lemon",
    category: "Fresh Produce",
    sellerName: "Sreemangal Citrus Collective",
    sellerRole: "Farmer",
    division: "Sylhet",
    originRegion: "Moulvibazar, Sylhet",
    upazila: "Sreemangal",
    unit: "100 pieces",
    unitWeightKg: 7,
    farmGatePriceBdt: 380,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 650,
    stockQty: 240,
    gradeLabel: "Grade A · Orchard Count",
    harvestOrBatchNote: "Packed in bamboo baskets",
    description:
      "Lemons (লেবু) harvested from hill orchards in Sreemangal and counted by the hundred directly at the hub.",
    image: "/assets/aistudio/_____8787e665.jpg",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–4 hundreds)", discountPercent: 0 },
      { minQty: 5, label: "Retailer (5–19 hundreds)", discountPercent: 6 },
      { minQty: 20, label: "Wholesale (20+ hundreds)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-mango-05",
    title: "Tree-Ripened Himsagar Mango",
    category: "Fresh Produce",
    sellerName: "Satkhira & Chapai Orchard Guild",
    sellerRole: "Farmer",
    division: "Rajshahi",
    originRegion: "Chapainawabganj, Rajshahi",
    upazila: "Shibganj",
    unit: "10 kg crate",
    unitWeightKg: 10,
    farmGatePriceBdt: 920,
    platformLogisticsBdt: 75,
    retailBenchmarkBdt: 1350,
    stockQty: 140,
    gradeLabel: "Export Select · Carbide-Free",
    harvestOrBatchNote: "Direct orchard dispatch",
    description:
      "Naturally matured Himsagar mangoes packed in slatted pine harvest crates with protective leaf cushioning. Direct orchard dispatch for retailers and households nationwide.",
    image: "/assets/commons/mango_bangladesh.jpg",
    bulkTiers: [
      { minQty: 1, label: "Household (1–4 crates)", discountPercent: 0 },
      { minQty: 5, label: "Retailer (5–24 crates)", discountPercent: 6 },
      { minQty: 25, label: "Wholesale (25+ crates)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-rice-02",
    title: "Aromatic Long-Grain Golden Rice (Kataribhog)",
    category: "Grains & Pulses",
    sellerName: "Northern & Sherpur Paddy Millers",
    sellerRole: "Retail Cooperative",
    division: "Rangpur",
    originRegion: "Dinajpur, Rangpur",
    upazila: "Dinajpur Sadar",
    unit: "25 kg sack",
    unitWeightKg: 25,
    farmGatePriceBdt: 2050,
    platformLogisticsBdt: 110,
    retailBenchmarkBdt: 2580,
    stockQty: 185,
    gradeLabel: "Grade A · 12.5% Moisture",
    harvestOrBatchNote: "Single-mill Aman crop",
    description:
      "Aged aromatic long-grain rice milled directly at source. Sealed in breathable woven burlap sacks with batch moisture verified below 13%.",
    image: "/assets/commons/rice_raw.jpg",
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–4)", discountPercent: 0 },
      { minQty: 5, label: "Storefront Lot (5–19)", discountPercent: 5 },
      { minQty: 20, label: "Bulk Pallet (20+)", discountPercent: 10 },
    ],
  },

  // ==========================================================
  // PART 2A: SEEDS & SEEDLINGS (All Bangladesh Suppliers)
  // ==========================================================
  {
    id: "lot-seeds-03",
    title: "High-Yield Hybrid Maize Seed",
    category: "Seeds & Seedlings",
    sellerName: "Chuadanga Agri-Input House",
    sellerRole: "Input Supplier",
    division: "Khulna",
    originRegion: "Chuadanga, Khulna",
    upazila: "Chuadanga Sadar",
    unit: "1 kg pack",
    unitWeightKg: 1,
    farmGatePriceBdt: 410,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 540,
    stockQty: 310,
    gradeLabel: "94% Germination Certified",
    harvestOrBatchNote: "Sealed kraft moisture pouch",
    description:
      "Certified high-yield hybrid maize seed sealed in moisture-barrier kraft pouches with sowing depth and spacing guides for all soil zones.",
    image: "/assets/commons/corn_seeds.jpg",
    bulkTiers: [
      { minQty: 1, label: "Smallholder (1–9 kg)", discountPercent: 0 },
      { minQty: 10, label: "Co-op Bundle (10–49 kg)", discountPercent: 6 },
      { minQty: 50, label: "Dealer Pack (50+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-seeds-paddy-08",
    title: "BRRI Dhan-50 (Banglamati) Paddy Seed",
    category: "Seeds & Seedlings",
    sellerName: "Haor & Valley Seed Foundation",
    sellerRole: "Input Supplier",
    division: "Sylhet",
    originRegion: "Sunamganj, Sylhet",
    upazila: "Sunamganj Sadar",
    unit: "10 kg bag",
    unitWeightKg: 10,
    farmGatePriceBdt: 680,
    platformLogisticsBdt: 45,
    retailBenchmarkBdt: 860,
    stockQty: 190,
    gradeLabel: "BADC Tag · 95% Purity",
    harvestOrBatchNote: "Foundation grade Aman/Boro seed",
    description:
      "Germination-tested fragrant BRRI Dhan-50 (বাংলামতি) foundation paddy seed packed in moisture-sealed 10 kg bags with clear nursery soaking instructions.",
    image: "/assets/commons/paddy_seeds.jpg",
    bulkTiers: [
      { minQty: 1, label: "1 Acre (1–2 bags)", discountPercent: 0 },
      { minQty: 3, label: "Cluster (3–9 bags)", discountPercent: 6 },
      { minQty: 10, label: "Co-op (10+ bags)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-seeds-winter-09",
    title: "BARI Hybrid Brinjal Seed",
    category: "Seeds & Seedlings",
    sellerName: "Gazipur National Seed Mart",
    sellerRole: "Input Supplier",
    division: "Dhaka",
    originRegion: "Gazipur, Dhaka",
    upazila: "Gazipur Sadar",
    unit: "100 g tin",
    unitWeightKg: 0.1,
    farmGatePriceBdt: 480,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 660,
    stockQty: 260,
    gradeLabel: "BARI Hybrid · Wilt Tolerant",
    harvestOrBatchNote: "Single-variety Rabi brinjal seed",
    description:
      "Bacterial-wilt tolerant BARI hybrid brinjal seed suited for alluvial and loamy soils across Bangladesh with high fruit set per cluster.",
    visualKind: "seeds",
    bulkTiers: [
      { minQty: 1, label: "Single Plot (1–4 tins)", discountPercent: 0 },
      { minQty: 5, label: "Farmer Group (5–19)", discountPercent: 7 },
      { minQty: 20, label: "Dealer (20+ tins)", discountPercent: 12 },
    ],
  },

  // ==========================================================
  // PART 2B: PESTICIDES & CROP PROTECTION (Single Items)
  // ==========================================================
  {
    id: "lot-pheromone-07",
    title: "Fruit-Fly Pheromone Trap (10-Pack)",
    category: "Pesticides & Crop Protection",
    sellerName: "Padma Bio-Protection House",
    sellerRole: "Input Supplier",
    division: "Rajshahi",
    originRegion: "Rajshahi",
    upazila: "Paba",
    unit: "10-trap pack",
    unitWeightKg: 2,
    farmGatePriceBdt: 680,
    platformLogisticsBdt: 40,
    retailBenchmarkBdt: 920,
    stockQty: 195,
    gradeLabel: "Zero-Residue Bio Control",
    harvestOrBatchNote: "60-day cuelure dispenser",
    description:
      "Climate-smart pheromone trap pack protecting tomato, cucurbit, and mango plots against fruit flies without synthetic chemical sprays.",
    visualKind: "bioprotect",
    bulkTiers: [
      { minQty: 1, label: "1 Acre Pack (1–2)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Pack (3–9)", discountPercent: 8 },
      { minQty: 10, label: "Dealer Pack (10+)", discountPercent: 15 },
    ],
  },
  {
    id: "lot-pest-neem-10",
    title: "Cold-Pressed Neem Oil (Azadirachtin)",
    category: "Pesticides & Crop Protection",
    sellerName: "Rangpur Bio-Botanicals",
    sellerRole: "Input Supplier",
    division: "Rangpur",
    originRegion: "Rangpur",
    upazila: "Mithapukur",
    unit: "1 litre bottle",
    unitWeightKg: 1,
    farmGatePriceBdt: 460,
    platformLogisticsBdt: 30,
    retailBenchmarkBdt: 640,
    stockQty: 240,
    gradeLabel: "1500 PPM · DAE Registered",
    harvestOrBatchNote: "Safe 24h pre-harvest interval",
    description:
      "Botanical Azadirachtin 1500 ppm neem extract controlling whiteflies, aphids, jassids, and red mites on brinjal, country beans, and chillies without leaving toxic harvest residue.",
    visualKind: "pesticide",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–5 L)", discountPercent: 0 },
      { minQty: 6, label: "Cluster (6–19 L)", discountPercent: 7 },
      { minQty: 20, label: "Co-op Carton (20+ L)", discountPercent: 13 },
    ],
  },
  {
    id: "lot-pest-blight-11",
    title: "Copper Oxychloride 50 WP Fungicide",
    category: "Pesticides & Crop Protection",
    sellerName: "Meghna Crop Guard",
    sellerRole: "Input Supplier",
    division: "Chattogram",
    originRegion: "Cumilla, Chattogram",
    upazila: "Daudkandi",
    unit: "500 g pouch",
    unitWeightKg: 0.5,
    farmGatePriceBdt: 340,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 470,
    stockQty: 320,
    gradeLabel: "50% WP · Fog & Rain Shield",
    harvestOrBatchNote: "Foliar spray for alu & tomato",
    description:
      "Broad-spectrum wettable copper oxychloride fungicide protecting winter new potatoes and field tomatoes from foggy-weather late blight and bacterial leaf spot.",
    visualKind: "pesticide",
    bulkTiers: [
      { minQty: 1, label: "Plot Pouch (1–9)", discountPercent: 0 },
      { minQty: 10, label: "Cluster Box (10–29)", discountPercent: 6 },
      { minQty: 30, label: "Wholesale (30+)", discountPercent: 12 },
    ],
  },

  // ==========================================================
  // PART 2C: FERTILIZERS & SOIL NUTRITION (Single Items)
  // ==========================================================
  {
    id: "lot-compost-04",
    title: "Enriched Organic Vermicompost Bio-Fertilizer",
    category: "Fertilizers & Soil Nutrition",
    sellerName: "Mymensingh Bio-Soil Works",
    sellerRole: "Input Supplier",
    division: "Mymensingh",
    originRegion: "Mymensingh",
    upazila: "Mymensingh Sadar",
    unit: "5 kg bag",
    unitWeightKg: 5,
    farmGatePriceBdt: 165,
    platformLogisticsBdt: 20,
    retailBenchmarkBdt: 245,
    stockQty: 520,
    gradeLabel: "Lab-Tested Humus",
    harvestOrBatchNote: "2mm sieved organic compost",
    description:
      "Fine-screened organic vermicompost rich in beneficial soil microbes and humic matter. Improves water retention and root uptake across vegetable beds.",
    image: "/assets/commons/vermicompost.jpg",
    bulkTiers: [
      { minQty: 1, label: "Plot Bag (1–9 bags)", discountPercent: 0 },
      { minQty: 10, label: "Acre Supply (10–49 bags)", discountPercent: 8 },
      { minQty: 50, label: "Farm Tonnage (50+ bags)", discountPercent: 14 },
    ],
  },
  {
    id: "lot-fert-micro-12",
    title: "Chelated Zinc (Zn) Soil Micronutrient",
    category: "Fertilizers & Soil Nutrition",
    sellerName: "Barishal Delta Agro Inputs",
    sellerRole: "Input Supplier",
    division: "Barishal",
    originRegion: "Barishal",
    upazila: "Barishal Sadar",
    unit: "1 kg pack",
    unitWeightKg: 1,
    farmGatePriceBdt: 350,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 470,
    stockQty: 275,
    gradeLabel: "EDTA Chelated Zinc 12%",
    harvestOrBatchNote: "Stops rice khaira & leaf stunting",
    description:
      "Water-soluble chelated zinc micronutrient preventing khaira leaf bronzing in paddy and boosting early root vigor in coastal and deltaic soils.",
    visualKind: "fertilizer",
    bulkTiers: [
      { minQty: 1, label: "1 Acre (1–4 packs)", discountPercent: 0 },
      { minQty: 5, label: "Cluster (5–19 packs)", discountPercent: 7 },
      { minQty: 20, label: "Dealer (20+ packs)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-fert-npk-13",
    title: "NPK 15-15-15 Granular Fertilizer",
    category: "Fertilizers & Soil Nutrition",
    sellerName: "Gazipur Soil Lab Co-op",
    sellerRole: "Input Supplier",
    division: "Dhaka",
    originRegion: "Gazipur, Dhaka",
    upazila: "Sreepur",
    unit: "25 kg sack",
    unitWeightKg: 25,
    farmGatePriceBdt: 1380,
    platformLogisticsBdt: 80,
    retailBenchmarkBdt: 1750,
    stockQty: 145,
    gradeLabel: "Slow-Release 15-15-15",
    harvestOrBatchNote: "Basal & top-dress granules",
    description:
      "Granulated balanced NPK 15-15-15 compound fertilizer reducing nutrient leaching in sandy-loam soils while supporting sturdy vegetable and paddy growth.",
    visualKind: "fertilizer",
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–4)", discountPercent: 0 },
      { minQty: 5, label: "Cluster (5–19)", discountPercent: 6 },
      { minQty: 20, label: "Co-op Truck (20+)", discountPercent: 11 },
    ],
  },

  // ==========================================================
  // PART 2D: FARMING EQUIPMENT & IRRIGATION (Single Items)
  // ==========================================================
  {
    id: "lot-drip-06",
    title: "Gravity-Fed Micro Drip Irrigation Kit (0.25 Acre)",
    category: "Farming Equipment",
    sellerName: "Chattogram Hill & Plain Irrigation",
    sellerRole: "Input Supplier",
    division: "Chattogram",
    originRegion: "Bandarban, Chattogram",
    upazila: "Lama",
    unit: "complete kit",
    unitWeightKg: 14,
    farmGatePriceBdt: 3450,
    platformLogisticsBdt: 150,
    retailBenchmarkBdt: 4400,
    stockQty: 68,
    gradeLabel: "UV-Stabilized 16mm",
    harvestOrBatchNote: "400m lateral + screen filter",
    description:
      "Complete low-pressure drip irrigation system with inline emitters, screen filter, main manifold, and shut-off valves tailored for hillside and plain vegetable rows.",
    visualKind: "irrigation",
    bulkTiers: [
      { minQty: 1, label: "Single Plot (1–2 kits)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Farm (3–9 kits)", discountPercent: 7 },
      { minQty: 10, label: "Co-op Order (10+ kits)", discountPercent: 13 },
    ],
  },
  {
    id: "lot-equip-sprayer-14",
    title: "16L Rechargeable Battery Knapsack Sprayer",
    category: "Farming Equipment",
    sellerName: "Jashore Field Engineering",
    sellerRole: "Input Supplier",
    division: "Khulna",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
    unit: "complete unit",
    unitWeightKg: 6.5,
    farmGatePriceBdt: 2450,
    platformLogisticsBdt: 120,
    retailBenchmarkBdt: 3250,
    stockQty: 84,
    gradeLabel: "12V 8Ah · 4 Brass Nozzles",
    harvestOrBatchNote: "12-tank spray per charge",
    description:
      "Heavy-duty 16-litre cordless agricultural knapsack sprayer with 12V rechargeable battery, pressure regulator, stainless lance, and 4 interchangeable mist nozzles.",
    visualKind: "equipment",
    bulkTiers: [
      { minQty: 1, label: "Individual (1–2 units)", discountPercent: 0 },
      { minQty: 3, label: "Group Buy (3–9 units)", discountPercent: 6 },
      { minQty: 10, label: "Co-op Order (10+ units)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-equip-scale-15",
    title: "100 kg Digital Hanging Field Scale",
    category: "Farming Equipment",
    sellerName: "Narsingdi Agri Hardware",
    sellerRole: "Input Supplier",
    division: "Dhaka",
    originRegion: "Narsingdi, Dhaka",
    upazila: "Raipura",
    unit: "unit",
    unitWeightKg: 1.2,
    farmGatePriceBdt: 1180,
    platformLogisticsBdt: 55,
    retailBenchmarkBdt: 1580,
    stockQty: 92,
    gradeLabel: "±20g Accuracy · Steel Hook",
    harvestOrBatchNote: "Anti-dhorta farm-gate weighing",
    description:
      "Backlit 100 kg heavy-duty digital hanging scale with tare function and stainless steel hook so farmers across Bangladesh verify exact harvest lot weights before pickup.",
    visualKind: "equipment",
    bulkTiers: [
      { minQty: 1, label: "Single Scale (1–2)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Order (3–9)", discountPercent: 7 },
      { minQty: 10, label: "Hub Bulk (10+)", discountPercent: 12 },
    ],
  },
];

export const MARKET_RATES: MarketRateRow[] = [
  {
    id: "rate-1",
    commodity: "Country Beans",
    grade: "Grade A",
    unit: "kg",
    farmGateBdt: 42,
    wholesaleBdt: 50,
    retailBdt: 120,
    origin: "Jashore / Cumilla",
    supplyState: "Seasonal",
  },
  {
    id: "rate-2",
    commodity: "Brinjal",
    grade: "Grade A",
    unit: "kg",
    farmGateBdt: 48,
    wholesaleBdt: 65,
    retailBdt: 115,
    origin: "Jamalpur / Bogura",
    supplyState: "Steady",
  },
  {
    id: "rate-3",
    commodity: "Pointed Gourd",
    grade: "Grade A",
    unit: "kg",
    farmGateBdt: 44,
    wholesaleBdt: 52,
    retailBdt: 85,
    origin: "Pabna / Jashore",
    supplyState: "Steady",
  },
  {
    id: "rate-4",
    commodity: "Green Chilli",
    grade: "Grade A",
    unit: "kg",
    farmGateBdt: 78,
    wholesaleBdt: 92,
    retailBdt: 110,
    origin: "Bogura / Panchagarh",
    supplyState: "Seasonal",
  },
  {
    id: "rate-5",
    commodity: "Aman Fine Rice (Milled)",
    grade: "DAM Benchmark",
    unit: "kg",
    farmGateBdt: 58,
    wholesaleBdt: 66,
    retailBdt: 74,
    origin: "Dinajpur / Sherpur",
    supplyState: "Abundant",
  },
  {
    id: "rate-6",
    commodity: "Potato",
    grade: "Grade A",
    unit: "kg",
    farmGateBdt: 45,
    wholesaleBdt: 60,
    retailBdt: 100,
    origin: "Munshiganj / Rangpur",
    supplyState: "Seasonal",
  },
];

export interface BuyerDemandRequest {
  id: string;
  buyerName: string;
  buyerRole: "Retailer" | "Wholesale Co-op" | "Consumer Group";
  cropRequested: string;
  category: Category;
  quantityNeeded: string;
  targetFarmGateBdt: number;
  unit: string;
  deliveryUpazila: string;
  pickupWindow: string;
}

export const BUYER_DEMAND_REQUESTS: BuyerDemandRequest[] = [
  {
    id: "req-1",
    buyerName: "Karwan Bazar Fresh Mart",
    buyerRole: "Retailer",
    cropRequested: "Country Beans",
    category: "Fresh Produce",
    quantityNeeded: "500 kg",
    targetFarmGateBdt: 46,
    unit: "kg",
    deliveryUpazila: "Jashore / Dhaka Corridor",
    pickupWindow: "Tuesday & Friday 6:00 AM",
  },
  {
    id: "req-2",
    buyerName: "Chattogram Pahartali Retail Co-op",
    buyerRole: "Wholesale Co-op",
    cropRequested: "Tomato & Brinjal",
    category: "Fresh Produce",
    quantityNeeded: "350 kg",
    targetFarmGateBdt: 52,
    unit: "kg",
    deliveryUpazila: "Cumilla / Jamalpur",
    pickupWindow: "Within 48 hours",
  },
  {
    id: "req-3",
    buyerName: "Uttara & Sylhet Community Kitchens",
    buyerRole: "Consumer Group",
    cropRequested: "Aromatic Golden Rice (25 kg sacks)",
    category: "Grains & Pulses",
    quantityNeeded: "20 sacks (500 kg)",
    targetFarmGateBdt: 2050,
    unit: "25 kg sack",
    deliveryUpazila: "Nationwide Dispatch",
    pickupWindow: "Weekly recurring order",
  },
];

export const INITIAL_PILOT_TRANSACTIONS: PilotTransaction[] = [
  {
    id: "PLT-001",
    date: "2026-12-02",
    upazila: "Jashore Sadar",
    cropOrInput: "Country Beans (10 × 40 kg baskets · 400 kg)",
    sellerName: "Satmail–Barinagar Krishi Cluster",
    buyerName: "Karwan Bazar Fresh Mart",
    grossValueBdt: 18400,
    commissionRatePct: 4.5,
    commissionRevenueBdt: 828,
    logisticsCostBdt: 680,
    paymentChannel: "bKash on Pickup",
    qaStatus: "Weight & Grade A Verified",
    stakeholderFeedback:
      "Farmer received full ৳18,400 farm-gate payout via bKash before truck departure; buyer saved 16% over aratdar quotes.",
  },
  {
    id: "PLT-002",
    date: "2026-12-04",
    upazila: "Munshiganj Sadar",
    cropOrInput: "Potato & Brinjal (200 kg · Grade A)",
    sellerName: "Munshiganj & Jamalpur Growers",
    buyerName: "Dhaka & Chattogram Retail Co-op",
    grossValueBdt: 9600,
    commissionRatePct: 4.5,
    commissionRevenueBdt: 432,
    logisticsCostBdt: 290,
    paymentChannel: "bKash on Pickup",
    qaStatus: "Weight & Grade A Verified",
    stakeholderFeedback:
      "Zero weight deduction at pickup; retailer scheduled repeat weekly basket order across Dhaka and Chattogram.",
  },
];

export const RESEARCH_QUOTES: ResearchQuote[] = [
  {
    id: "q-1",
    speaker: "Md. Abdul Karim",
    role: "Vegetable Farmer (3.5 Acres)",
    location: "Jashore & Rajshahi Belt",
    quote:
      "At the local arat, middlemen deduct 2 kg per 40 kg sack as 'dhorta' and hold my money for four days. If SHOSHYO verifies exact scale weight and pays via bKash when the van picks up, a 4% fee still leaves me ahead by ৳400–৳600 per lot.",
    metricTakeaway: "+13% net payout via zero weight deductions",
  },
  {
    id: "q-2",
    speaker: "Sharmin Akter",
    role: "Neighborhood Produce Retailer",
    location: "Dhaka & Chattogram Retail Route",
    quote:
      "My biggest loss isn't price, it's bruised tomatoes hidden at the bottom of wholesale baskets. Knowing the lot was grade-inspected at pickup and seeing the farm-gate receipt builds trust so I reorder from the same cluster.",
    metricTakeaway: "Spoilage cut from ~14% to <4% on inspected crates",
  },
  {
    id: "q-3",
    speaker: "Rafiqul Islam",
    role: "Agri-Input Dealer & Seed Distributor",
    location: "Gazipur & Mymensingh Corridor",
    quote:
      "Farmers hesitate to switch seed brands unless they know how they'll sell the harvest. Bundling germination-tested seed with harvest pickup gives us steady demand and justifies a 3.5%–4% supplier commission.",
    metricTakeaway: "3.5%–4% viable supplier commission on verified orders",
  },
];

export const IMPLEMENTATION_PHASES: ImplementationPhase[] = [
  {
    phaseNumber: 1,
    title: "Validate National Market Demand",
    status: "Completed",
    objective:
      "Confirm willingness to pay, disintermediation risks, and net farmer margin advantage through structured primary interviews across key farming corridors.",
    deliverables: [
      "Surveyed 18 producers & 10 retailers across major agricultural districts and urban markets",
      "Documented field interviews confirming bKash-on-pickup & zero-weight-deduction demand",
      "Benchmarked net farmer earnings vs. traditional aratdar, Fashol, and Sadai",
    ],
    exitGate: "≥70% of interviewed farmers confirm ≥10% net margin gain",
  },
  {
    phaseNumber: 2,
    title: "Build Regional Supply & Buyer Clusters",
    status: "Active Pilot",
    objective:
      "Solve the chicken-and-egg problem by connecting verified farmer clusters across all 8 divisions with recurring wholesale and retail buyers.",
    deliverables: [
      "Onboard verified produce, grain, and certified input listings across all 8 divisions",
      "Activate recurring wholesale, retail co-op, and community kitchen buyers",
      "Standardize crate weights (25 kg & 50 kg) and Grade A/B inspection rubrics",
    ],
    exitGate: "Verified lots + recurring buyers active across regional corridors",
  },
  {
    phaseNumber: 3,
    title: "Execute Live Pickup Transactions",
    status: "Active Pilot",
    objective:
      "Move from conceptual flows to documented live pickup transactions with real bKash settlement and QA checks across regional collection hubs.",
    deliverables: [
      "Execute physical scale weigh-in & product-grade inspection at pickup",
      "Settle farm-gate value via bKash Merchant/Agent immediately upon dispatch",
      "Record gross value, tiered commission, logistics expense, and feedback",
    ],
    exitGate: "Completed & documented transactions with <5% spoilage",
  },
  {
    phaseNumber: 4,
    title: "Validate Revenue & Inter-District Logistics",
    status: "Next",
    objective:
      "Prove unit economics under tiered commissions (3.5%–5%) and lock down per-lot collection and regional trunk transportation costs.",
    deliverables: [
      "Operate 3.5%–5% tiered commission model across produce and inputs",
      "Confirm break-even monthly lot volume against fixed operating expenses",
      "Lock fixed per-lot van vs. regional hub drop-off cost allocation schedule",
    ],
    exitGate: "Positive contribution margin per lot after van logistics",
  },
  {
    phaseNumber: 5,
    title: "Scale Nationwide Network & Services",
    status: "Planned",
    objective:
      "Prevent disintermediation via retention tools and expand dual-side monetization across all 64 districts of Bangladesh.",
    deliverables: [
      "Scale 3.5%–4% supplier commission on seeds, bio-fertilizers, & drip kits nationwide",
      "Launch repeat-order scheduling, digital QA receipts, and seasonal contracts",
      "Connect all 8 divisional collection centers with synchronized cold-chain & grain haulage",
    ],
    exitGate: "≥60% 30-day buyer repeat rate & nationwide dual-side revenue",
  },
];

export interface ShoshyoHub {
  id: string;
  name: string;
  upazila: string;
  district: string;
  division: BangladeshDivision;
  address: string;
  coordinator: string;
  operatingHours: string;
  services: string[];
  dailyScaleCapacityKg: number;
  activeFarmersConnected: number;
}

export const SHOSHYO_HUBS: ShoshyoHub[] = [
  {
    id: "hub-dhaka-munshiganj",
    name: "Munshiganj & Dhaka Central Hub",
    upazila: "Munshiganj Sadar",
    district: "Munshiganj",
    division: "Dhaka",
    address: "Muktarpur Agri-Dispatch Road, Munshiganj",
    coordinator: "Mahmudul Hasan (Central Ops)",
    operatingHours: "Sat–Thu · 6:00 AM – 7:00 PM",
    services: [
      "Digital 500 kg Scale & Grade A Inspection",
      "Instant bKash Pickup Settlement Desk",
      "National Seed & Hardware Pickup Counter",
    ],
    dailyScaleCapacityKg: 9000,
    activeFarmersConnected: 64,
  },
  {
    id: "hub-jashore-khulna",
    name: "Jashore Satmail Collection Center",
    upazila: "Jashore Sadar",
    district: "Jashore",
    division: "Khulna",
    address: "Satmail–Barinagar Agri Corridor, Jashore",
    coordinator: "Nusrat Jahan (QA Officer)",
    operatingHours: "Daily · 5:30 AM – 4:00 PM",
    services: [
      "Ventilated Bamboo Crate Exchange",
      "Pre-Dispatch Country Beans, Pointed Gourd & Potato Grading",
      "Drip Irrigation & Bio-Input Stock",
    ],
    dailyScaleCapacityKg: 7500,
    activeFarmersConnected: 58,
  },
  {
    id: "hub-cumilla-ctg",
    name: "Cumilla South-East Corridor Hub",
    upazila: "Chandina",
    district: "Cumilla",
    division: "Chattogram",
    address: "Chandina Highway Vegetable Shed, Cumilla",
    coordinator: "Saiful Islam (Field Lead)",
    operatingHours: "Sat–Thu · 6:00 AM – 6:00 PM",
    services: [
      "Tomato & Winter Vegetable Cold-Crate Dispatch",
      "Fungicide & Soil Care Distribution Desk",
      "Dhaka–Chattogram Highway Trunk Loading",
    ],
    dailyScaleCapacityKg: 6800,
    activeFarmersConnected: 47,
  },
  {
    id: "hub-bogura-rajshahi",
    name: "Bogura & Rajshahi North-West Hub",
    upazila: "Shibganj",
    district: "Bogura",
    division: "Rajshahi",
    address: "Mokamtola–Charmatha Agri Point, Bogura",
    coordinator: "Tariqul Islam (Field Lead)",
    operatingHours: "Sat–Thu · 6:00 AM – 7:00 PM",
    services: [
      "Chilli, Mango & Pointed Gourd Grading",
      "Pheromone Trap & Bio-Input Counter",
      "Instant bKash Scale Verification Desk",
    ],
    dailyScaleCapacityKg: 6500,
    activeFarmersConnected: 42,
  },
  {
    id: "hub-sylhet-haor",
    name: "Sylhet & Sreemangal Valley Center",
    upazila: "Sreemangal",
    district: "Moulvibazar",
    division: "Sylhet",
    address: "Station Road Agri-Aggregation Shed, Sreemangal",
    coordinator: "Farhana Begum (Regional Lead)",
    operatingHours: "Sat–Thu · 7:00 AM – 6:00 PM",
    services: [
      "Haor Boro Paddy Seed & Moisture Testing",
      "Gourd, Citrus & Hill Produce Packing",
      "bKash Agent Settlement & Input Counter",
    ],
    dailyScaleCapacityKg: 5200,
    activeFarmersConnected: 36,
  },
  {
    id: "hub-rangpur-dinajpur",
    name: "Dinajpur & Rangpur Grain & Potato Hub",
    upazila: "Dinajpur Sadar",
    district: "Dinajpur",
    division: "Rangpur",
    address: "Pulhat Mill Gate Road, Dinajpur Sadar",
    coordinator: "Kamrul Hasan (Grain QA)",
    operatingHours: "Sat–Thu · 8:00 AM – 6:00 PM",
    services: [
      "Digital Paddy Moisture Meter (<13% Check)",
      "25 kg Burlap Sack Sealing & Dispatch",
      "Seasonal Input-Offset Credit Desk",
    ],
    dailyScaleCapacityKg: 12000,
    activeFarmersConnected: 55,
  },
];

export interface CropAdvisoryGuide {
  id: string;
  cropName: string;
  seasonWindow: string;
  soilType: string;
  seedRateKgPerAcre: number;
  vermicompostBagsPerAcre: number;
  pheromonePacksPerAcre: number;
  expectedYieldKgPerAcre: number;
  avgFarmGateBdtPerKg: number;
  irrigationSchedule: string;
  gradeATarget: string;
  advisoryNotes: string[];
  recommendedInputIds: string[];
}

export const CROP_ADVISORY_GUIDES: CropAdvisoryGuide[] = [
  {
    id: "adv-tomato",
    cropName: "Tomato",
    seasonWindow: "Rabi (Oct – Mar)",
    soilType: "Well-drained sandy loam (pH 6.0–6.8)",
    seedRateKgPerAcre: 0.25,
    vermicompostBagsPerAcre: 16,
    pheromonePacksPerAcre: 1,
    expectedYieldKgPerAcre: 11500,
    avgFarmGateBdtPerKg: 56,
    irrigationSchedule:
      "Light drip every 4–5 days during flowering; stop 5 days before harvest for firmness.",
    gradeATarget: "Uniform 60–90g fruit, zero cracks, stem intact",
    advisoryNotes: [
      "Install 10 pheromone traps/acre 20 days after transplanting to cut fruit borer damage below 3%.",
      "Apply 50% vermicompost at bed preparation and 50% top-dressed at first truss bloom.",
      "Harvest at breaker-pink stage before 9:00 AM for regional SHOSHYO van pickup.",
    ],
    recommendedInputIds: [
      "lot-seeds-03",
      "lot-compost-04",
      "lot-pheromone-07",
    ],
  },
  {
    id: "adv-rice",
    cropName: "Aromatic Golden Rice (BRRI-50)",
    seasonWindow: "Aman / Boro",
    soilType: "Silty clay loam",
    seedRateKgPerAcre: 10,
    vermicompostBagsPerAcre: 12,
    pheromonePacksPerAcre: 1,
    expectedYieldKgPerAcre: 1850,
    avgFarmGateBdtPerKg: 82,
    irrigationSchedule:
      "Maintain 3–5 cm standing water until milky grain stage; drain 12 days prior to sickle harvest.",
    gradeATarget: "Moisture ≤ 12.8%, unbroken grain > 92%",
    advisoryNotes: [
      "Use germination-tested seed (>90%) and soak 24 hours before nursery sowing.",
      "Verify paddy moisture at your nearest SHOSHYO grain hub before sealing in 25 kg burlap sacks.",
    ],
    recommendedInputIds: ["lot-seeds-03", "lot-compost-04"],
  },
  {
    id: "adv-maize",
    cropName: "Hybrid Maize (High-Yield Feed & Grain)",
    seasonWindow: "Rabi & Kharif-1",
    soilType: "Fertile alluvial loam",
    seedRateKgPerAcre: 8,
    vermicompostBagsPerAcre: 14,
    pheromonePacksPerAcre: 1,
    expectedYieldKgPerAcre: 3400,
    avgFarmGateBdtPerKg: 34,
    irrigationSchedule:
      "Critical watering at knee-high, tasseling, and grain-filling stages.",
    gradeATarget: "Clean shelled kernels, moisture ≤ 13.5%",
    advisoryNotes: [
      "Space rows 60 cm × 20 cm for optimal cob size and airflow.",
      "Pair with pheromone traps early to prevent fall armyworm leaf loss.",
    ],
    recommendedInputIds: [
      "lot-seeds-03",
      "lot-compost-04",
      "lot-pheromone-07",
    ],
  },
  {
    id: "adv-mango",
    cropName: "Himsagar Orchard Mango",
    seasonWindow: "Summer Harvest (May – Jun)",
    soilType: "Deep calcareous loam",
    seedRateKgPerAcre: 0,
    vermicompostBagsPerAcre: 20,
    pheromonePacksPerAcre: 2,
    expectedYieldKgPerAcre: 4200,
    avgFarmGateBdtPerKg: 92,
    irrigationSchedule:
      "Irrigate twice during fruit set and marble stage to prevent premature drop.",
    gradeATarget: "Carbide-free tree maturity, ≥ 220g/fruit, zero sap burn",
    advisoryNotes: [
      "Hang methyl-eugenol pheromone traps 45 days pre-harvest to prevent fruit-fly stings.",
      "Pack in leaf-lined slatted pine 10 kg crates rather than stacked plastic sacks.",
    ],
    recommendedInputIds: ["lot-compost-04", "lot-pheromone-07"],
  },
];

export function formatBdt(amountBdt: number): string {
  return `৳${Math.round(amountBdt).toLocaleString("en-US")}`;
}

export function formatCurrency(amountBdt: number): string {
  return formatBdt(amountBdt);
}

/**
 * Tiered SHOSHYO commission schedule replacing the unsustainable flat 2% (৳40 on ৳2,000):
 * - Small lots (< ৳5,000): 5.0%
 * - Mid retail lots (৳5,000 – ৳24,999): 4.5%
 * - Bulk wholesale lots (≥ ৳25,000): 3.5%
 * - Input-supplier listings: 4.0%
 */
export function getTieredCommissionRatePct(
  subtotalBdt: number,
  sellerRole?: SellerRole
): number {
  if (sellerRole === "Input Supplier") return 4.0;
  if (subtotalBdt >= 25000) return 3.5;
  if (subtotalBdt >= 5000) return 4.5;
  return 5.0;
}

export function getPickupLogisticsAdjustmentBdt(
  baseLogisticsBdt: number,
  mode: PickupResponsibility
): number {
  if (mode === "hub-dropoff") {
    return Math.round(baseLogisticsBdt * 0.65);
  }
  if (mode === "supplier-freight") {
    return Math.round(baseLogisticsBdt * 0.5);
  }
  return baseLogisticsBdt;
}

export function getUnitPriceForQty(
  listing: MarketplaceListing,
  qty: number
): {
  baseUnitBdt: number;
  discountPercent: number;
  discountedUnitBdt: number;
  activeTierLabel: string;
  commissionRatePct: number;
  commissionPerUnitBdt: number;
} {
  const grossFarmGateBatch = listing.farmGatePriceBdt * qty;
  const commissionRatePct = getTieredCommissionRatePct(
    grossFarmGateBatch,
    listing.sellerRole
  );
  const commissionPerUnitBdt = Math.round(
    listing.farmGatePriceBdt * (commissionRatePct / 100)
  );
  const baseUnitBdt =
    listing.farmGatePriceBdt +
    commissionPerUnitBdt +
    listing.platformLogisticsBdt;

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
    commissionRatePct,
    commissionPerUnitBdt,
  };
}
