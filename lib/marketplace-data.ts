import type { StaticImageData } from "next/image";
import bdBrinjalImg from "@/src/assets/images/bd_brinjal_begun_1796478150135.jpg";
import bdSheemCauliflowerImg from "@/src/assets/images/bd_sheem_cauliflower_1796478149986.jpg";
import bdChilliTomatoImg from "@/src/assets/images/bd_chilli_tomato_1796478152813.jpg";
import bdPotatoGourdImg from "@/src/assets/images/bd_new_potato_gourd_1796478151550.jpg";
import produceRiceImg from "@/src/assets/images/produce_golden_rice_1796474340986.jpg";
import inputSeedsImg from "@/src/assets/images/input_organic_seeds_1796474343831.jpg";
import inputFertilizerImg from "@/src/assets/images/input_bio_fertilizer_1796474342945.jpg";
import produceMangoesImg from "@/src/assets/images/produce_mango_crates_1796474342288.jpg";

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

export interface MarketplaceListing {
  id: string;
  title: string;
  category: Category;
  sellerName: string;
  sellerRole: SellerRole;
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
  image?: StaticImageData;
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
  // PART 1: WHAT FARMERS SELL (Single-Product Harvests Only)
  // ==========================================================
  {
    id: "lot-brinjal-01",
    title: "Deshi Tal Begun (Purple Brinjal)",
    category: "Fresh Produce",
    sellerName: "Bogura Growers Collective",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 48,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 115,
    stockQty: 720,
    gradeLabel: "Grade A · Zero Borer",
    harvestOrBatchNote: "Morning haat harvest",
    description:
      "Freshly picked glossy Bangladeshi purple brinjal (তাল বেগুন), hand-sorted at farm gate and packed in ventilated bamboo jhuri with instant bKash payment on pickup.",
    image: bdBrinjalImg,
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Jhuri (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-sheem-02",
    title: "Deshi Sheem (Winter Country Beans)",
    category: "Fresh Produce",
    sellerName: "Satmail–Barinagar Krishi Cluster",
    sellerRole: "Farmer",
    originRegion: "Jashore, Khulna",
    upazila: "Bogura Sadar",
    unit: "40 kg basket",
    unitWeightKg: 40,
    farmGatePriceBdt: 1840,
    platformLogisticsBdt: 110,
    retailBenchmarkBdt: 4600,
    stockQty: 52,
    gradeLabel: "Grade A · Winter Harvest",
    harvestOrBatchNote: "Direct Satmail & Bogura dispatch",
    description:
      "Crisp flat Bangladeshi country beans (দেশি শিম) sorted into 40 kg bamboo baskets—bypassing multi-layer aratdar markups between district wholesale and Dhaka retail.",
    image: bdSheemCauliflowerImg,
    bulkTiers: [
      { minQty: 1, label: "Single Basket (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Market Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-phulkopi-16",
    title: "Winter Phulkopi (Cauliflower)",
    category: "Fresh Produce",
    sellerName: "Shibganj Krishi Cluster",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "piece",
    unitWeightKg: 1,
    farmGatePriceBdt: 40,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 60,
    stockQty: 640,
    gradeLabel: "Grade A · Tight Curd",
    harvestOrBatchNote: "Morning field cut",
    description:
      "Compact, snow-white Bangladeshi winter cauliflower heads (শীতের ফুলকপি) trimmed with protective outer leaves and counted directly at farm gate.",
    visualKind: "produce",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–24 pcs)", discountPercent: 0 },
      { minQty: 25, label: "Retail Lot (25–99 pcs)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ pcs)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-chilli-tomato-03",
    title: "Bogura Kacha Morich (Green Chilli)",
    category: "Fresh Produce",
    sellerName: "Shibganj Krishi Cluster",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 78,
    platformLogisticsBdt: 5,
    retailBenchmarkBdt: 120,
    stockQty: 480,
    gradeLabel: "Grade A · Scale Checked",
    harvestOrBatchNote: "Picked before 8:00 AM",
    description:
      "Pungent slender Bangladeshi green chillies (কাঁচা মরিচ) sorted into ventilated bamboo baskets with zero dhorta weight deductions.",
    image: bdChilliTomatoImg,
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-tomato-17",
    title: "Deshi Field Tomato (Lal Tomato)",
    category: "Fresh Produce",
    sellerName: "Bogura Growers Collective",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 82,
    platformLogisticsBdt: 6,
    retailBenchmarkBdt: 140,
    stockQty: 540,
    gradeLabel: "Grade A · Breaker Pink",
    harvestOrBatchNote: "Zero bruised bottom-layer packing",
    description:
      "Firm local deshi field tomatoes (দেশি টমেটো) harvested at breaker-pink maturity and packed in shallow crates so bottom fruit never crushes in transit.",
    visualKind: "produce",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Crate (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-potato-potol-04",
    title: "Notun Alu (Fresh New Potato)",
    category: "Fresh Produce",
    sellerName: "Jashore Charmatha Farmers",
    sellerRole: "Farmer",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
    unit: "50 kg sack",
    unitWeightKg: 50,
    farmGatePriceBdt: 2250,
    platformLogisticsBdt: 135,
    retailBenchmarkBdt: 4750,
    stockQty: 64,
    gradeLabel: "Grade A · Freshly Dug",
    harvestOrBatchNote: "Zero cold-storage delay",
    description:
      "Freshly dug thin-skinned Bangladeshi new potatoes (নতুন আলু) graded by size and packed in breathable 50 kg jute sacks.",
    image: bdPotatoGourdImg,
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Wholesale Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-potol-18",
    title: "Deshi Potol (Striped Pointed Gourd)",
    category: "Fresh Produce",
    sellerName: "Jashore Charmatha Farmers",
    sellerRole: "Farmer",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 44,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 90,
    stockQty: 410,
    gradeLabel: "Grade A · Tender Flesh",
    harvestOrBatchNote: "Satmail wholesale direct",
    description:
      "Tender dark-green striped Bangladeshi pointed gourds (দেশি পটল) picked fresh in Jashore with firm skin and minimal seed hardness.",
    visualKind: "produce",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-lau-19",
    title: "Kochi Lau (Tender Bottle Gourd)",
    category: "Fresh Produce",
    sellerName: "Bogura Growers Collective",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "piece",
    unitWeightKg: 1.5,
    farmGatePriceBdt: 32,
    platformLogisticsBdt: 4,
    retailBenchmarkBdt: 90,
    stockQty: 390,
    gradeLabel: "Grade A · 1.5 kg Avg",
    harvestOrBatchNote: "Early morning vine pick",
    description:
      "Young pale-green Bangladeshi bottle gourds (কচি লাউ) harvested early on the vine with soft skin and crisp flesh.",
    visualKind: "produce",
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 pcs)", discountPercent: 0 },
      { minQty: 20, label: "Retailer Lot (20–79 pcs)", discountPercent: 6 },
      { minQty: 80, label: "Wholesale (80+ pcs)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-mango-05",
    title: "Tree-Ripened Himsagar Mango",
    category: "Fresh Produce",
    sellerName: "Chapainawabganj Orchard Guild",
    sellerRole: "Farmer",
    originRegion: "Chapainawabganj",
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
      "Naturally matured Himsagar mangoes packed in slatted pine harvest crates with protective leaf cushioning. Direct orchard dispatch for retailers and households.",
    image: produceMangoesImg,
    bulkTiers: [
      { minQty: 1, label: "Household (1–4 crates)", discountPercent: 0 },
      { minQty: 5, label: "Retailer (5–24 crates)", discountPercent: 6 },
      { minQty: 25, label: "Wholesale (25+ crates)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-rice-02",
    title: "Aromatic Long-Grain Golden Rice (Dinajpur)",
    category: "Grains & Pulses",
    sellerName: "Dinajpur Paddy Millers",
    sellerRole: "Retail Cooperative",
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
      "Aged aromatic long-grain rice milled directly at source in Dinajpur. Sealed in breathable woven burlap sacks with batch moisture verified below 13%.",
    image: produceRiceImg,
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–4)", discountPercent: 0 },
      { minQty: 5, label: "Storefront Lot (5–19)", discountPercent: 5 },
      { minQty: 20, label: "Bulk Pallet (20+)", discountPercent: 10 },
    ],
  },

  // ==========================================================
  // PART 2A: SEEDS & SEEDLINGS (Farmers Buy - Single Items)
  // ==========================================================
  {
    id: "lot-seeds-03",
    title: "High-Yield Hybrid Maize Seed",
    category: "Seeds & Seedlings",
    sellerName: "Barind Agri-Input House",
    sellerRole: "Input Supplier",
    originRegion: "Gazipur, Dhaka",
    upazila: "Bogura Sadar",
    unit: "1 kg pack",
    unitWeightKg: 1,
    farmGatePriceBdt: 410,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 540,
    stockQty: 310,
    gradeLabel: "94% Germination Certified",
    harvestOrBatchNote: "Sealed kraft moisture pouch",
    description:
      "Certified high-yield hybrid maize seed sealed in moisture-barrier kraft pouches with sowing depth and spacing guides.",
    image: inputSeedsImg,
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
    sellerName: "Dinajpur Seed Foundation",
    sellerRole: "Input Supplier",
    originRegion: "Dinajpur, Rangpur",
    upazila: "Dinajpur Sadar",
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
    visualKind: "seeds",
    bulkTiers: [
      { minQty: 1, label: "1 Acre (1–2 bags)", discountPercent: 0 },
      { minQty: 3, label: "Cluster (3–9 bags)", discountPercent: 6 },
      { minQty: 10, label: "Co-op (10+ bags)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-seeds-winter-09",
    title: "BARI Hybrid Brinjal (Begun) Seed",
    category: "Seeds & Seedlings",
    sellerName: "Shibganj Seed Mart",
    sellerRole: "Input Supplier",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "100 g tin",
    unitWeightKg: 0.1,
    farmGatePriceBdt: 480,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 660,
    stockQty: 260,
    gradeLabel: "BARI Hybrid · Wilt Tolerant",
    harvestOrBatchNote: "Single-variety Rabi brinjal seed",
    description:
      "Bacterial-wilt tolerant BARI hybrid purple brinjal seed suited for Bogura and Rajshahi loamy soils with high fruit set per cluster.",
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
    sellerName: "Barind Agri-Input House",
    sellerRole: "Input Supplier",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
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
    sellerName: "Barind Agri-Input House",
    sellerRole: "Input Supplier",
    originRegion: "Rajshahi",
    upazila: "Bogura Sadar",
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
    sellerName: "Jashore Crop Guard",
    sellerRole: "Input Supplier",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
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
    image: inputFertilizerImg,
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
    sellerName: "Mymensingh Bio-Soil Works",
    sellerRole: "Input Supplier",
    originRegion: "Mymensingh",
    upazila: "Bogura Sadar",
    unit: "1 kg pack",
    unitWeightKg: 1,
    farmGatePriceBdt: 350,
    platformLogisticsBdt: 25,
    retailBenchmarkBdt: 470,
    stockQty: 275,
    gradeLabel: "EDTA Chelated Zinc 12%",
    harvestOrBatchNote: "Stops rice khaira & leaf stunting",
    description:
      "Water-soluble chelated zinc micronutrient preventing khaira leaf bronzing in paddy and boosting early root vigor in winter vegetables.",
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
    originRegion: "Gazipur, Dhaka",
    upazila: "Bogura Sadar",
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
    sellerName: "Jashore Field Engineering",
    sellerRole: "Input Supplier",
    originRegion: "Jashore, Khulna",
    upazila: "Jashore Sadar",
    unit: "complete kit",
    unitWeightKg: 14,
    farmGatePriceBdt: 3450,
    platformLogisticsBdt: 150,
    retailBenchmarkBdt: 4400,
    stockQty: 68,
    gradeLabel: "UV-Stabilized 16mm",
    harvestOrBatchNote: "400m lateral + screen filter",
    description:
      "Complete low-pressure drip irrigation system with inline emitters, screen filter, main manifold, and shut-off valves tailored for smallholder vegetable rows.",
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
    originRegion: "Jashore, Khulna",
    upazila: "Bogura Sadar",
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
    sellerName: "Bogura Agri Hardware",
    sellerRole: "Input Supplier",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "unit",
    unitWeightKg: 1.2,
    farmGatePriceBdt: 1180,
    platformLogisticsBdt: 55,
    retailBenchmarkBdt: 1580,
    stockQty: 92,
    gradeLabel: "±20g Accuracy · Steel Hook",
    harvestOrBatchNote: "Anti-dhorta farm-gate weighing",
    description:
      "Backlit 100 kg heavy-duty digital hanging scale with tare function and stainless steel hook so farmers verify exact harvest lot weights before truck pickup.",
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
    commodity: "Country Beans (Sheem)",
    grade: "Grade A · Winter",
    unit: "kg",
    farmGateBdt: 42,
    wholesaleBdt: 50,
    retailBdt: 120,
    origin: "Jashore",
    supplyState: "Seasonal",
  },
  {
    id: "rate-2",
    commodity: "Deshi Brinjal (Tal Begun)",
    grade: "Grade A · Fresh",
    unit: "kg",
    farmGateBdt: 48,
    wholesaleBdt: 65,
    retailBdt: 115,
    origin: "Bogura / Jashore",
    supplyState: "Steady",
  },
  {
    id: "rate-3",
    commodity: "Pointed Gourd (Potol)",
    grade: "Grade A · Striped",
    unit: "kg",
    farmGateBdt: 44,
    wholesaleBdt: 52,
    retailBdt: 85,
    origin: "Jashore",
    supplyState: "Steady",
  },
  {
    id: "rate-4",
    commodity: "Green Chilli (Kacha Morich)",
    grade: "Grade A · Fresh",
    unit: "kg",
    farmGateBdt: 78,
    wholesaleBdt: 92,
    retailBdt: 110,
    origin: "Bogura Sadar",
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
    origin: "Dinajpur",
    supplyState: "Abundant",
  },
  {
    id: "rate-6",
    commodity: "New Potato (Notun Alu)",
    grade: "Freshly Dug",
    unit: "kg",
    farmGateBdt: 45,
    wholesaleBdt: 60,
    retailBdt: 100,
    origin: "Munshiganj / Bogura",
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
    cropRequested: "Deshi Country Beans (Sheem)",
    category: "Fresh Produce",
    quantityNeeded: "500 kg",
    targetFarmGateBdt: 46,
    unit: "kg",
    deliveryUpazila: "Bogura Sadar",
    pickupWindow: "Tuesday & Friday 6:00 AM",
  },
  {
    id: "req-2",
    buyerName: "Satmatha Retail Cooperative",
    buyerRole: "Wholesale Co-op",
    cropRequested: "Deshi Tal Begun (Purple Brinjal)",
    category: "Fresh Produce",
    quantityNeeded: "250 kg",
    targetFarmGateBdt: 52,
    unit: "kg",
    deliveryUpazila: "Bogura Sadar",
    pickupWindow: "Within 48 hours",
  },
  {
    id: "req-3",
    buyerName: "Uttara Community Kitchen",
    buyerRole: "Consumer Group",
    cropRequested: "Aromatic Golden Rice (25 kg sacks)",
    category: "Grains & Pulses",
    quantityNeeded: "20 sacks (500 kg)",
    targetFarmGateBdt: 2050,
    unit: "25 kg sack",
    deliveryUpazila: "Dinajpur Sadar",
    pickupWindow: "Weekly recurring order",
  },
];

export const INITIAL_PILOT_TRANSACTIONS: PilotTransaction[] = [
  {
    id: "PLT-001",
    date: "2026-12-02",
    upazila: "Bogura Sadar",
    cropOrInput: "Deshi Sheem (Country Beans · 10 × 40 kg baskets · 400 kg)",
    sellerName: "Shibganj Krishi Cluster",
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
    upazila: "Bogura Sadar",
    cropOrInput: "Deshi Tal Begun (160 kg · Grade A)",
    sellerName: "Bogura Growers Collective",
    buyerName: "Satmatha Retail Cooperative",
    grossValueBdt: 8880,
    commissionRatePct: 4.5,
    commissionRevenueBdt: 400,
    logisticsCostBdt: 240,
    paymentChannel: "bKash on Pickup",
    qaStatus: "Weight & Grade A Verified",
    stakeholderFeedback:
      "Zero weight deduction at pickup; retailer scheduled repeat weekly basket order for Tuesday and Friday.",
  },
];

export const RESEARCH_QUOTES: ResearchQuote[] = [
  {
    id: "q-1",
    speaker: "Md. Abdul Karim",
    role: "Vegetable Farmer (3.5 Acres)",
    location: "Bogura Sadar, Bogura",
    quote:
      "At the local arat, middlemen deduct 2 kg per 40 kg sack as 'dhorta' and hold my money for four days. If SHOSHYO verifies exact scale weight and pays via bKash when the van picks up, a 4% fee still leaves me ahead by ৳400–৳600 per lot.",
    metricTakeaway: "+13% net payout via zero weight deductions",
  },
  {
    id: "q-2",
    speaker: "Sharmin Akter",
    role: "Neighborhood Produce Retailer",
    location: "Banani & Mirpur Retail Route, Dhaka",
    quote:
      "My biggest loss isn't price—it's bruised tomatoes hidden at the bottom of wholesale baskets. Knowing the lot was grade-inspected at pickup and seeing the farm-gate receipt builds trust so I reorder from the same cluster.",
    metricTakeaway: "Spoilage cut from ~14% to <4% on inspected crates",
  },
  {
    id: "q-3",
    speaker: "Rafiqul Islam",
    role: "Agri-Input Dealer & Seed Distributor",
    location: "Gazipur & Bogura Corridor",
    quote:
      "Farmers hesitate to switch seed brands unless they know how they'll sell the harvest. Bundling germination-tested maize seed with harvest pickup gives us steady demand and justifies a 3.5%–4% supplier commission.",
    metricTakeaway: "3.5%–4% viable supplier commission on verified orders",
  },
];

export const IMPLEMENTATION_PHASES: ImplementationPhase[] = [
  {
    phaseNumber: 1,
    title: "Validate Market Demand",
    status: "Completed",
    objective:
      "Confirm willingness to pay, disintermediation risks, and net farmer margin advantage through structured primary interviews.",
    deliverables: [
      "Surveyed 18 producers & 10 retailers across Bogura and Dhaka corridors",
      "Documented 3 field interviews confirming bKash-on-pickup & zero-weight-deduction demand",
      "Benchmarked net farmer earnings vs. traditional aratdar, Fashol, and Sadai",
    ],
    exitGate: "≥70% of interviewed farmers confirm ≥10% net margin gain",
  },
  {
    phaseNumber: 2,
    title: "Establish Initial Supply & Demand",
    status: "Active Pilot",
    objective:
      "Solve the chicken-and-egg problem by concentrating strictly on Fresh Vegetables in Bogura Sadar Upazila.",
    deliverables: [
      "Target: Onboard 10 verified agricultural listings in Bogura Sadar",
      "Target: Activate at least 3 recurring wholesale/retail buyers",
      "Standardize crate weights (25 kg & 50 kg) and Grade A/B rubrics",
    ],
    exitGate: "10 active lots + 3 active buyers in 1 upazila & 1 crop category",
  },
  {
    phaseNumber: 3,
    title: "Execute Pilot Transactions",
    status: "Active Pilot",
    objective:
      "Move from conceptual flows to documented live pickup transactions with real bKash settlement and QA checks.",
    deliverables: [
      "Execute physical scale weigh-in & product-grade inspection at pickup",
      "Settle farm-gate value via bKash Merchant/Agent immediately upon dispatch",
      "Record gross value, tiered commission, logistics expense, and feedback",
    ],
    exitGate: "Completed & documented pilot transactions with <5% spoilage",
  },
  {
    phaseNumber: 4,
    title: "Validate Revenue & Logistics",
    status: "Next",
    objective:
      "Prove unit economics under tiered commissions (3%–5%) and lock down per-lot collection transportation costs.",
    deliverables: [
      "Replace flat 2% (৳40/৳2,000) fee with 3%–5% tiered commission model",
      "Confirm break-even monthly lot volume against fixed operating expenses",
      "Lock fixed per-lot van vs. hub drop-off cost allocation schedule",
    ],
    exitGate: "Positive contribution margin per lot after van logistics",
  },
  {
    phaseNumber: 5,
    title: "Scale Operations & Additional Services",
    status: "Planned",
    objective:
      "Prevent disintermediation via retention tools and expand monetization into input suppliers and credit-linked orders.",
    deliverables: [
      "Activate 3.5%–4% supplier commission on seeds, bio-fertilizers, & drip kits",
      "Launch repeat-order scheduling, digital QA receipts, and seasonal contracts",
      "Expand into second upazila (Dinajpur) for grains & pulses",
    ],
    exitGate: "≥60% 30-day buyer repeat rate & dual-side input revenue",
  },
];

export interface ShoshyoHub {
  id: string;
  name: string;
  upazila: string;
  district: string;
  address: string;
  coordinator: string;
  operatingHours: string;
  services: string[];
  dailyScaleCapacityKg: number;
  activeFarmersConnected: number;
}

export const SHOSHYO_HUBS: ShoshyoHub[] = [
  {
    id: "hub-bogura-sadar",
    name: "Bogura Sadar Collection & Input Center",
    upazila: "Bogura Sadar",
    district: "Bogura",
    address: "Plot 12, Charmatha Agri-Corridor, Bogura Sadar",
    coordinator: "Tariqul Islam (Field Lead)",
    operatingHours: "Sat–Thu · 6:00 AM – 7:00 PM",
    services: [
      "Digital 500 kg Scale & Grade A Inspection",
      "Instant bKash Pickup Settlement Desk",
      "Verified Seed & Vermicompost Pickup Counter",
    ],
    dailyScaleCapacityKg: 6500,
    activeFarmersConnected: 42,
  },
  {
    id: "hub-shibganj",
    name: "Shibganj Vegetable Drop-Off Point",
    upazila: "Shibganj",
    district: "Bogura",
    address: "Mokamtola Bazar West Shed, Shibganj",
    coordinator: "Nusrat Jahan (QA Officer)",
    operatingHours: "Daily · 5:30 AM – 3:00 PM",
    services: [
      "Ventilated Bamboo Crate Exchange",
      "Pre-Dispatch Tomato & Chili Grading",
      "Pheromone Trap & Bio-Input Stock",
    ],
    dailyScaleCapacityKg: 4000,
    activeFarmersConnected: 29,
  },
  {
    id: "hub-dinajpur",
    name: "Dinajpur Mill & Grain Aggregation Hub",
    upazila: "Dinajpur Sadar",
    district: "Dinajpur",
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
    cropName: "Heirloom & Roma Field Tomatoes",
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
      "Harvest at breaker-pink stage before 9:00 AM for Bogura Sadar van pickup.",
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
      "Verify paddy moisture at the Dinajpur Hub before sealing in 25 kg burlap sacks.",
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
