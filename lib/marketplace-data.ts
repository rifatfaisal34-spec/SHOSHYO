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
  | "Seeds & Inputs"
  | "Soil & Nutrition";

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
  visualKind?: "irrigation" | "bioprotect";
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
  {
    id: "lot-brinjal-01",
    title: "Deshi Tal & Lomba Begun (Purple Brinjal)",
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
      "Freshly picked glossy Bangladeshi round and long purple brinjal (তাল ও লম্বা বেগুন), hand-sorted at farm gate and packed in ventilated bamboo jhuri with instant bKash payment on pickup.",
    image: bdBrinjalImg,
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Jhuri (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 12 },
    ],
  },
  {
    id: "lot-sheem-02",
    title: "Deshi Sheem (Country Beans) & Phulkopi Lot",
    category: "Fresh Produce",
    sellerName: "Satmail–Barinagar Krishi Cluster",
    sellerRole: "Farmer",
    originRegion: "Jashore, Khulna",
    upazila: "Bogura Sadar",
    unit: "40 kg crate",
    unitWeightKg: 40,
    farmGatePriceBdt: 1840,
    platformLogisticsBdt: 110,
    retailBenchmarkBdt: 4600,
    stockQty: 52,
    gradeLabel: "Grade A · Winter Harvest",
    harvestOrBatchNote: "Direct Satmail & Bogura dispatch",
    description:
      "Crisp flat Bangladeshi country beans (দেশি শিম) paired with tight winter cauliflower heads in bamboo baskets—bypassing multi-layer aratdar markups between district wholesale and Dhaka retail.",
    image: bdSheemCauliflowerImg,
    bulkTiers: [
      { minQty: 1, label: "Single Basket (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Market Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-chilli-tomato-03",
    title: "Bogura Kacha Morich & Deshi Field Tomato",
    category: "Fresh Produce",
    sellerName: "Shibganj Krishi Cluster",
    sellerRole: "Farmer",
    originRegion: "Bogura, Rajshahi",
    upazila: "Bogura Sadar",
    unit: "kg",
    unitWeightKg: 1,
    farmGatePriceBdt: 78,
    platformLogisticsBdt: 5,
    retailBenchmarkBdt: 130,
    stockQty: 480,
    gradeLabel: "Grade A · Scale Checked",
    harvestOrBatchNote: "Picked before 8:00 AM",
    description:
      "Pungent slender Bangladeshi green chillies (কাঁচা মরিচ) and firm local deshi tomatoes sorted into bamboo baskets with zero dhorta weight deductions.",
    image: bdChilliTomatoImg,
    bulkTiers: [
      { minQty: 1, label: "Standard (1–19 kg)", discountPercent: 0 },
      { minQty: 20, label: "Retail Lot (20–99 kg)", discountPercent: 6 },
      { minQty: 100, label: "Wholesale Lot (100+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-potato-potol-04",
    title: "Notun Alu (New Potato), Potol & Lau Mixed Lot",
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
      "Freshly dug Bangladeshi new potatoes (নতুন আলু) paired with striped pointed gourds (পটল) and tender bottle gourds (লাউ) in breathable jute sacks.",
    image: bdPotatoGourdImg,
    bulkTiers: [
      { minQty: 1, label: "Single Sack (1–3)", discountPercent: 0 },
      { minQty: 4, label: "Retailer Lot (4–14)", discountPercent: 5 },
      { minQty: 15, label: "Wholesale Truck (15+)", discountPercent: 10 },
    ],
  },
  {
    id: "lot-rice-02",
    title: "Aromatic Long-Grain Golden Rice",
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
  {
    id: "lot-seeds-03",
    title: "Hybrid Maize & Vegetable Seed Pack",
    category: "Seeds & Inputs",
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
      "Certified high-yield hybrid maize and seasonal vegetable seed bundle sealed in moisture-barrier kraft pouches with sowing depth and spacing guides.",
    image: inputSeedsImg,
    bulkTiers: [
      { minQty: 1, label: "Smallholder (1–9 kg)", discountPercent: 0 },
      { minQty: 10, label: "Co-op Bundle (10–49 kg)", discountPercent: 6 },
      { minQty: 50, label: "Dealer Pack (50+ kg)", discountPercent: 11 },
    ],
  },
  {
    id: "lot-compost-04",
    title: "Enriched Organic Vermicompost Bio-Fertilizer",
    category: "Soil & Nutrition",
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
    gradeLabel: "Lab-Tested NPK",
    harvestOrBatchNote: "2mm sieved humus",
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
    id: "lot-mango-05",
    title: "Tree-Ripened Himsagar Mango Crate",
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
    id: "lot-drip-06",
    title: "Gravity-Fed Micro Drip Irrigation Kit (0.25 Acre)",
    category: "Seeds & Inputs",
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
      "Complete low-pressure drip irrigation layout including inline emitters, screen filter, main manifold, and shut-off valves tailored for smallholder vegetable rows.",
    visualKind: "irrigation",
    bulkTiers: [
      { minQty: 1, label: "Single Plot (1–2 kits)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Farm (3–9 kits)", discountPercent: 7 },
      { minQty: 10, label: "Co-op Order (10+ kits)", discountPercent: 13 },
    ],
  },
  {
    id: "lot-pheromone-07",
    title: "Pheromone Trap & Bio-Shield Crop Kit (10-Pack)",
    category: "Seeds & Inputs",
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
    harvestOrBatchNote: "60-day cuelure + methyl eugenol",
    description:
      "Climate-smart pheromone trap bundle protecting tomato, cucurbit, and mango plots against fruit flies without synthetic chemical sprays—improving export & retail grade compliance.",
    visualKind: "bioprotect",
    bulkTiers: [
      { minQty: 1, label: "1 Acre Pack (1–2)", discountPercent: 0 },
      { minQty: 3, label: "Cluster Pack (3–9)", discountPercent: 8 },
      { minQty: 10, label: "Dealer Pack (10+)", discountPercent: 15 },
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
    cropRequested: "Deshi Country Beans (Sheem) & Cauliflower",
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
    cropRequested: "Deshi Tal Begun & Kacha Morich",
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
    cropOrInput: "Deshi Sheem & Cauliflower (10 × 40 kg baskets · 400 kg)",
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
    cropOrInput: "Deshi Tal Begun (120 kg) + Kacha Morich (40 kg)",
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
    // Farmer drops at Upazila Hub; lowers SHOSHYO collection cost by 35%
    return Math.round(baseLogisticsBdt * 0.65);
  }
  if (mode === "supplier-freight") {
    // Input supplier absorbs 50% of regional freight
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
