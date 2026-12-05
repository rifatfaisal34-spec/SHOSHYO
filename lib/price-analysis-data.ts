export type MacroCategory =
  | "Vegetables & Tuber Crops"
  | "Fruits & Cash Crops"
  | "Grains & Cereals"
  | "Pulses, Oilseeds & Spices";

export interface JashoreDhakaComparisonRow {
  id: string;
  cropEn: string;
  cropBn: string;
  unit: "kg" | "piece";
  jashoreWholesaleMin: number;
  jashoreWholesaleMax: number;
  jashoreNoteEn?: string;
  jashoreNoteBn?: string;
  dhakaRetailMin: number | null;
  dhakaRetailMax: number | null;
  dhakaNoteEn?: string;
  dhakaNoteBn?: string;
  spreadPctLabel: string;
}

export interface DamRetailBenchmarkRow {
  id: string;
  group: "rice" | "spices-pulses" | "dhaka-veg";
  productEn: string;
  productBn: string;
  unitEn: string;
  unitBn: string;
  retailMin: number;
  retailMax: number;
  sourceLabelEn: string;
  sourceLabelBn: string;
  noteEn?: string;
  noteBn?: string;
}

export interface BbsHistoricalFarmgateRow {
  id: string;
  cropEn: string;
  cropBn: string;
  harvestPriceBdtPerKg: number;
  fiscalYear: string;
}

export interface CropInventoryGroup {
  id: string;
  macroCategory: MacroCategory;
  subGroupEn: string;
  subGroupBn: string;
  items: Array<{
    en: string;
    bn: string;
    detailEn?: string;
    detailBn?: string;
  }>;
}

export interface PriceDatabaseRecord {
  id: string;
  cropEn: string;
  cropBn: string;
  category: MacroCategory;
  districtEn: string;
  districtBn: string;
  harvestSeasonEn: string;
  harvestSeasonBn: string;
  unit: string;
  /** Indicative farmgate price (BDT). Null if no verified current quote is exposed without fabrication. */
  farmgateBdt: number | null;
  farmgateSourceNoteEn: string;
  farmgateSourceNoteBn: string;
  localWholesaleBdt: number | null;
  dhakaWholesaleBdt: number | null;
  retailBdt: number | null;
  retailRangeLabel: string;
  transportCostPerKgBdt: number;
  spoilagePct: number;
  priorityForDirectProcurement: boolean;
  priorityReasonEn?: string;
  priorityReasonBn?: string;
}

/**
 * Market observations: 4–5 December 2026 (Satmail–Barinagar wholesale market, Jashore -> Dhaka retail)
 * Source: TBS News & Dhaka market reporting
 */
export const JASHORE_DHAKA_OBSERVATIONS: JashoreDhakaComparisonRow[] = [
  {
    id: "jd-radish",
    cropEn: "Radish",
    cropBn: "মূলা",
    unit: "kg",
    jashoreWholesaleMin: 30,
    jashoreWholesaleMax: 35,
    dhakaRetailMin: 50,
    dhakaRetailMax: 70,
    spreadPctLabel: "+67–100%",
  },
  {
    id: "jd-pointed-gourd",
    cropEn: "Pointed gourd",
    cropBn: "পটল",
    unit: "kg",
    jashoreWholesaleMin: 50,
    jashoreWholesaleMax: 55,
    dhakaRetailMin: 70,
    dhakaRetailMax: 100,
    spreadPctLabel: "+40–82%",
  },
  {
    id: "jd-cauliflower",
    cropEn: "Cauliflower",
    cropBn: "ফুলকপি",
    unit: "piece",
    jashoreWholesaleMin: 50,
    jashoreWholesaleMax: 50,
    jashoreNoteEn: "~৳50/kg wholesale",
    jashoreNoteBn: "~৳৫০/কেজি পাইকারি",
    dhakaRetailMin: 50,
    dhakaRetailMax: 60,
    dhakaNoteEn: "৳50–60 each",
    dhakaNoteBn: "৳৫০–৬০ / পিস",
    spreadPctLabel: "Unit shift (kg → piece)",
  },
  {
    id: "jd-country-beans",
    cropEn: "Country beans",
    cropBn: "শিম",
    unit: "kg",
    jashoreWholesaleMin: 50,
    jashoreWholesaleMax: 50,
    jashoreNoteEn: "~৳50/kg",
    jashoreNoteBn: "~৳৫০/কেজি",
    dhakaRetailMin: 100,
    dhakaRetailMax: 140,
    spreadPctLabel: "+100–180%",
  },
  {
    id: "jd-eggplant",
    cropEn: "Eggplant (Brinjal)",
    cropBn: "বেগুন",
    unit: "kg",
    jashoreWholesaleMin: 60,
    jashoreWholesaleMax: 70,
    dhakaRetailMin: 100,
    dhakaRetailMax: 130,
    spreadPctLabel: "+67–86%",
  },
  {
    id: "jd-papaya",
    cropEn: "Papaya",
    cropBn: "পেঁপে",
    unit: "kg",
    jashoreWholesaleMin: 25,
    jashoreWholesaleMax: 25,
    jashoreNoteEn: "~৳25/kg",
    jashoreNoteBn: "~৳২৫/কেজি",
    dhakaRetailMin: 30,
    dhakaRetailMax: 40,
    spreadPctLabel: "+20–60%",
  },
  {
    id: "jd-taro-stems",
    cropEn: "Taro stems",
    cropBn: "কচুর লতি/ডাঁটা",
    unit: "kg",
    jashoreWholesaleMin: 45,
    jashoreWholesaleMax: 45,
    jashoreNoteEn: "~৳45/kg",
    jashoreNoteBn: "~৳৪৫/কেজি",
    dhakaRetailMin: null,
    dhakaRetailMax: null,
    dhakaNoteEn: "Varies by Dhaka market",
    dhakaNoteBn: "বাজারভেদে ভিন্ন",
    spreadPctLabel: "Varies",
  },
  {
    id: "jd-bottle-gourd",
    cropEn: "Bottle gourd",
    cropBn: "লাউ",
    unit: "piece",
    jashoreWholesaleMin: 30,
    jashoreWholesaleMax: 32,
    dhakaRetailMin: 80,
    dhakaRetailMax: 100,
    dhakaNoteEn: "৳80–100 each",
    dhakaNoteBn: "৳৮০–১০০ / পিস",
    spreadPctLabel: "+150–213%",
  },
  {
    id: "jd-cabbage",
    cropEn: "Cabbage",
    cropBn: "বাঁধাকপি",
    unit: "piece",
    jashoreWholesaleMin: 40,
    jashoreWholesaleMax: 50,
    jashoreNoteEn: "৳40–50 each",
    jashoreNoteBn: "৳৪০–৫০ / পিস",
    dhakaRetailMin: 50,
    dhakaRetailMax: 60,
    dhakaNoteEn: "৳50–60 each",
    dhakaNoteBn: "৳৫০–৬০ / পিস",
    spreadPctLabel: "+20–25%",
  },
];

export const DAM_AND_DHAKA_RETAIL_BENCHMARKS: DamRetailBenchmarkRow[] = [
  // Other Dhaka vegetables (4–5 Dec 2026)
  {
    id: "veg-tomato",
    group: "dhaka-veg",
    productEn: "Tomato",
    productBn: "টমেটো",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 100,
    retailMax: 160,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-carrot",
    group: "dhaka-veg",
    productEn: "Carrot",
    productBn: "গাজর",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 150,
    retailMax: 160,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-bitter-gourd",
    group: "dhaka-veg",
    productEn: "Bitter gourd",
    productBn: "করলা",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 100,
    retailMax: 150,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-okra",
    group: "dhaka-veg",
    productEn: "Okra",
    productBn: "ঢেঁড়স",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 90,
    retailMax: 100,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-snake-gourd",
    group: "dhaka-veg",
    productEn: "Snake gourd",
    productBn: "চিচিঙ্গা",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 80,
    retailMax: 100,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-green-chilli",
    group: "dhaka-veg",
    productEn: "Green chilli",
    productBn: "কাঁচা মরিচ",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 80,
    retailMax: 120,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-new-potato",
    group: "dhaka-veg",
    productEn: "New potato",
    productBn: "নতুন আলু",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 80,
    retailMax: 120,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-green-papaya",
    group: "dhaka-veg",
    productEn: "Green papaya",
    productBn: "কাঁচা পেঁপে",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 30,
    retailMax: 40,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  {
    id: "veg-leafy",
    group: "dhaka-veg",
    productEn: "Spinach & leafy vegetables",
    productBn: "পালংশাক ও শাকসবজি",
    unitEn: "bunch",
    unitBn: "আঁটি",
    retailMin: 25,
    retailMax: 40,
    sourceLabelEn: "Dhaka Retail (4–5 Dec 2026)",
    sourceLabelBn: "ঢাকা খুচরা (৪–৫ ডিসে ২০২৬)",
  },
  // DAM Milled Rice
  {
    id: "rice-aman-fine",
    group: "rice",
    productEn: "Aman fine rice (milled)",
    productBn: "আমন চিকন চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 72,
    retailMax: 75,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
    noteEn: "Milled rice rate; paddy farmgate priced separately",
    noteBn: "ছাঁটা চালের দাম; খামার পর্যায়ের ধানের দাম আলাদা",
  },
  {
    id: "rice-aman-medium",
    group: "rice",
    productEn: "Aman medium rice (milled)",
    productBn: "আমন মাঝারি চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 56,
    retailMax: 60,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
  },
  {
    id: "rice-aman-coarse",
    group: "rice",
    productEn: "Aman coarse rice (milled)",
    productBn: "আমন মোটা চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 48,
    retailMax: 50,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
  },
  {
    id: "rice-boro-fine",
    group: "rice",
    productEn: "Boro fine rice (milled)",
    productBn: "বোরো চিকন চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 66,
    retailMax: 70,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
  },
  {
    id: "rice-boro-medium",
    group: "rice",
    productEn: "Boro medium rice (milled)",
    productBn: "বোরো মাঝারি চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 55,
    retailMax: 57,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
  },
  {
    id: "rice-boro-coarse",
    group: "rice",
    productEn: "Boro coarse rice (milled)",
    productBn: "বোরো মোটা চাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 47,
    retailMax: 49,
    sourceLabelEn: "DAM Retail Benchmark",
    sourceLabelBn: "ডিএএম খুচরা বাজারদর",
  },
  // DAM Spices & Pulses
  {
    id: "sp-local-onion",
    group: "spices-pulses",
    productEn: "Local onion",
    productBn: "দেশি পেঁয়াজ",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 60,
    retailMax: 64,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-local-garlic",
    group: "spices-pulses",
    productEn: "Local garlic",
    productBn: "দেশি রসুন",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 173,
    retailMax: 186,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-imp-garlic",
    group: "spices-pulses",
    productEn: "Imported garlic",
    productBn: "আমদানিকৃত রসুন",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 192,
    retailMax: 204,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-local-ginger",
    group: "spices-pulses",
    productEn: "Local ginger",
    productBn: "দেশি আদা",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 154,
    retailMax: 174,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-imp-ginger",
    group: "spices-pulses",
    productEn: "Imported ginger",
    productBn: "আমদানিকৃত আদা",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 167,
    retailMax: 186,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-green-chilli-dam",
    group: "spices-pulses",
    productEn: "Green chilli (DAM peak ref.)",
    productBn: "কাঁচা মরিচ (ডিএএম দর)",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 218,
    retailMax: 237,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-mung-dal",
    group: "spices-pulses",
    productEn: "Mung dal",
    productBn: "মুগ ডাল",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 122,
    retailMax: 128,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
  {
    id: "sp-chickpea",
    group: "spices-pulses",
    productEn: "Whole chickpea",
    productBn: "আস্ত ছোলা",
    unitEn: "kg",
    unitBn: "কেজি",
    retailMin: 85,
    retailMax: 90,
    sourceLabelEn: "DAM Retail Reference",
    sourceLabelBn: "ডিএএম খুচরা দর",
  },
];

/**
 * Historical BBS harvest-time prices received by farmers (FY2024–25, compiled by NRF).
 * Clearly marked as historical FY2024–25 harvest-time benchmarks, NOT Dec 2026 live quotes.
 */
export const BBS_HISTORICAL_FARMGATE: BbsHistoricalFarmgateRow[] = [
  {
    id: "bbs-boro-paddy",
    cropEn: "Boro paddy, coarse",
    cropBn: "বোরো ধান (মোটা)",
    harvestPriceBdtPerKg: 30.5,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-aman-paddy",
    cropEn: "Aman paddy, coarse",
    cropBn: "আমন ধান (মোটা)",
    harvestPriceBdtPerKg: 30.4,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-wheat",
    cropEn: "Wheat",
    cropBn: "গম",
    harvestPriceBdtPerKg: 36.6,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-lentil",
    cropEn: "Lentil",
    cropBn: "মসুর",
    harvestPriceBdtPerKg: 90.8,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-potato",
    cropEn: "Local potato",
    cropBn: "দেশি আলু",
    harvestPriceBdtPerKg: 39.7,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-onion",
    cropEn: "Onion",
    cropBn: "পেঁয়াজ",
    harvestPriceBdtPerKg: 66.8,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-garlic",
    cropEn: "Garlic",
    cropBn: "রসুন",
    harvestPriceBdtPerKg: 160.0,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-green-chilli",
    cropEn: "Green chilli",
    cropBn: "কাঁচা মরিচ",
    harvestPriceBdtPerKg: 92.4,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-brinjal",
    cropEn: "Brinjal",
    cropBn: "বেগুন",
    harvestPriceBdtPerKg: 37.1,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-tomato",
    cropEn: "Tomato",
    cropBn: "টমেটো",
    harvestPriceBdtPerKg: 60.3,
    fiscalYear: "FY2024–25",
  },
  {
    id: "bbs-fazli-mango",
    cropEn: "Fazli mango",
    cropBn: "ফজলি আম",
    harvestPriceBdtPerKg: 77.0,
    fiscalYear: "FY2024–25",
  },
];

/**
 * 13-Column Bangladesh Agricultural Procurement & Margin Database
 * Tailored for direct-from-farmer marketplace procurement & margin analysis.
 */
export const INITIAL_PRICE_DATABASE: PriceDatabaseRecord[] = [
  {
    id: "db-tomato",
    cropEn: "Tomato",
    cropBn: "টমেটো",
    category: "Vegetables & Tuber Crops",
    districtEn: "Bogura / Jashore",
    districtBn: "বগুড়া / যশোর",
    harvestSeasonEn: "Rabi (Nov–Mar)",
    harvestSeasonBn: "রবি (নভে–মার্চ)",
    unit: "kg",
    farmgateBdt: 60.3,
    farmgateSourceNoteEn: "BBS FY24–25 harvest-time benchmark",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ ফসল কাটার সময়ের দর",
    localWholesaleBdt: 78,
    dhakaWholesaleBdt: 98,
    retailBdt: 130,
    retailRangeLabel: "৳100–160 (Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 12,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Highly seasonal, sharp price swings & up to 12% transport bruising without crates.",
    priorityReasonBn:
      "মৌসুমি দামের তীব্র ওঠানামা এবং ক্রেট ছাড়া পরিবহনে ১২% পর্যন্ত পচন।",
  },
  {
    id: "db-country-beans",
    cropEn: "Country beans",
    cropBn: "শিম",
    category: "Vegetables & Tuber Crops",
    districtEn: "Jashore (Satmail–Barinagar)",
    districtBn: "যশোর (সাতমাইল–বারিনগর)",
    harvestSeasonEn: "Rabi (Nov–Feb)",
    harvestSeasonBn: "রবি (নভে–ফেব্রু)",
    unit: "kg",
    farmgateBdt: 42,
    farmgateSourceNoteEn: "Derived below Dec 4 Jashore wholesale (~৳50/kg)",
    farmgateSourceNoteBn: "৪ ডিসে যশোর পাইকারি (~৳৫০/কেজি)-এর নিচে",
    localWholesaleBdt: 50,
    dhakaWholesaleBdt: 82,
    retailBdt: 120,
    retailRangeLabel: "৳100–140 (5 Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 8,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "100–180% jump from Jashore wholesale (৳50) to Dhaka retail (৳100–140).",
    priorityReasonBn:
      "যশোর পাইকারি (৳৫০) থেকে ঢাকা খুচরা (৳১০০–১৪০) দামে ১০০–১৮০% বৃদ্ধি।",
  },
  {
    id: "db-brinjal",
    cropEn: "Brinjal (Eggplant)",
    cropBn: "বেগুন",
    category: "Vegetables & Tuber Crops",
    districtEn: "Jashore / Bogura",
    districtBn: "যশোর / বগুড়া",
    harvestSeasonEn: "Year-round (Peak Rabi)",
    harvestSeasonBn: "সারা বছর (প্রধান রবি)",
    unit: "kg",
    farmgateBdt: 37.1,
    farmgateSourceNoteEn: "BBS FY24–25 harvest-time benchmark",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ ফসল কাটার সময়ের দর",
    localWholesaleBdt: 65,
    dhakaWholesaleBdt: 88,
    retailBdt: 115,
    retailRangeLabel: "৳100–130 (Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 10,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "High perishability & multiple faria/aratdar layers cut farmer share below 35%.",
    priorityReasonBn:
      "দ্রুত পচনশীলতা ও একাধিক মধ্যস্বত্বভোগীর কারণে কৃষকের অংশ ৩৫%-এর নিচে।",
  },
  {
    id: "db-cauliflower",
    cropEn: "Cauliflower",
    cropBn: "ফুলকপি",
    category: "Vegetables & Tuber Crops",
    districtEn: "Jashore / Rangpur",
    districtBn: "যশোর / রংপুর",
    harvestSeasonEn: "Winter Rabi (Nov–Feb)",
    harvestSeasonBn: "শীতকালীন রবি (নভে–ফেব্রু)",
    unit: "kg / piece",
    farmgateBdt: 40,
    farmgateSourceNoteEn: "Indicative farmgate below Dec 4 wholesale (~৳50/kg)",
    farmgateSourceNoteBn: "৪ ডিসে পাইকারি (~৳৫০/কেজি) সাপেক্ষে আনুমানিক",
    localWholesaleBdt: 50,
    dhakaWholesaleBdt: 48,
    retailBdt: 55,
    retailRangeLabel: "৳50–60 each (Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 11,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Seasonal supply concentration & November rainfall crop damage drive urban spikes.",
    priorityReasonBn:
      "মৌসুমি সরবরাহ ঘনত্ব এবং নভেম্বরের বৃষ্টিতে ক্ষতি হওয়ায় শহরে দাম চড়া।",
  },
  {
    id: "db-green-chilli",
    cropEn: "Green chilli",
    cropBn: "কাঁচা মরিচ",
    category: "Pulses, Oilseeds & Spices",
    districtEn: "Bogura / Manikganj / Jashore",
    districtBn: "বগুড়া / মানিকগঞ্জ / যশোর",
    harvestSeasonEn: "Kharif & Rabi",
    harvestSeasonBn: "খরিফ ও রবি",
    unit: "kg",
    farmgateBdt: 92.4,
    farmgateSourceNoteEn: "BBS FY24–25 harvest-time benchmark",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ ফসল কাটার সময়ের দর",
    localWholesaleBdt: 115,
    dhakaWholesaleBdt: 145,
    retailBdt: 100,
    retailRangeLabel: "৳80–120 Dhaka (DAM peak ৳218–237)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 9,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Extreme weather-driven price volatility between glut and shortage weeks.",
    priorityReasonBn:
      "আবহাওয়াভেদে অতিরিক্ত সরবরাহ ও ঘাটতির সপ্তাহে দামের তীব্র অস্থিরতা।",
  },
  {
    id: "db-potato",
    cropEn: "Potato (Local / New)",
    cropBn: "আলু (দেশি / নতুন)",
    category: "Vegetables & Tuber Crops",
    districtEn: "Munshiganj / Bogura / Rangpur",
    districtBn: "মুন্সিগঞ্জ / বগুড়া / রংপুর",
    harvestSeasonEn: "Rabi (Jan–Mar)",
    harvestSeasonBn: "রবি (জানু–মার্চ)",
    unit: "kg",
    farmgateBdt: 39.7,
    farmgateSourceNoteEn: "BBS FY24–25 local potato harvest price",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ দেশি আলু ফসলকালীন দর",
    localWholesaleBdt: 58,
    dhakaWholesaleBdt: 76,
    retailBdt: 100,
    retailRangeLabel: "৳80–120 new potato (Dec 2026)",
    transportCostPerKgBdt: 1.75,
    spoilagePct: 4,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Massive national volume with cold-storage leverage & bulk wholesale demand.",
    priorityReasonBn:
      "বৃহৎ উৎপাদন পরিমাণ, হিমাগার সুবিধা ও পাইকারি চাহিদার বড় সুযোগ।",
  },
  {
    id: "db-onion",
    cropEn: "Local onion",
    cropBn: "দেশি পেঁয়াজ",
    category: "Pulses, Oilseeds & Spices",
    districtEn: "Pabna / Faridpur",
    districtBn: "পাবনা / ফরিদপুর",
    harvestSeasonEn: "Rabi (Feb–Apr)",
    harvestSeasonBn: "রবি (ফেব্রু–এপ্রিল)",
    unit: "kg",
    farmgateBdt: 48,
    farmgateSourceNoteEn:
      "DAM retail ৳60–64; BBS FY24–25 peak harvest was ৳66.80",
    farmgateSourceNoteBn:
      "ডিএএম খুচরা ৳৬০–৬৪; বিবিএস ২০২৪–২৫ দর ছিল ৳৬৬.৮০",
    localWholesaleBdt: 54,
    dhakaWholesaleBdt: 58,
    retailBdt: 62,
    retailRangeLabel: "৳60–64 (DAM retail ref.)",
    transportCostPerKgBdt: 1.73,
    spoilagePct: 6,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Import-sensitive staple with frequent farmgate-to-retail timing mismatches.",
    priorityReasonBn:
      "আমদানি-সংবেদনশীল পণ্য এবং মৌসুমভেদে দামের বড় ব্যবধান।",
  },
  {
    id: "db-mango",
    cropEn: "Mango (Fazli / Himsagar)",
    cropBn: "আম (ফজলি / হিমসাগর)",
    category: "Fruits & Cash Crops",
    districtEn: "Rajshahi / Chapainawabganj / Naogaon",
    districtBn: "রাজশাহী / চাঁপাইনবাবগঞ্জ / নওগাঁ",
    harvestSeasonEn: "Summer (May–Jul)",
    harvestSeasonBn: "গ্রীষ্ম (মে–জুলাই)",
    unit: "kg",
    farmgateBdt: 77.0,
    farmgateSourceNoteEn: "BBS FY24–25 Fazli mango harvest price",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ ফজলি আম বাগান পর্যায়ের দর",
    localWholesaleBdt: 90,
    dhakaWholesaleBdt: 112,
    retailBdt: 140,
    retailRangeLabel: "৳120–160 seasonal urban crates",
    transportCostPerKgBdt: 2.1,
    spoilagePct: 14,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "Short harvest window + carbide-free crate grading unlocks premium urban buyers.",
    priorityReasonBn:
      "স্বল্প সংগ্রহ মৌসুম ও কার্বাইডমুক্ত ক্রেট গ্রেডিংয়ে সরাসরি উচ্চমূল্য।",
  },
  {
    id: "db-rice-aman",
    cropEn: "Aman rice (Fine / Coarse milled)",
    cropBn: "আমন চাল (চিকন / মোটা)",
    category: "Grains & Cereals",
    districtEn: "Dinajpur / Naogaon / Bogura",
    districtBn: "দিনাজপুর / নওগাঁ / বগুড়া",
    harvestSeasonEn: "Aman (Nov–Dec)",
    harvestSeasonBn: "আমন (নভে–ডিসে)",
    unit: "kg",
    farmgateBdt: 30.4,
    farmgateSourceNoteEn:
      "BBS FY24–25 coarse paddy farmgate (not milled rice)",
    farmgateSourceNoteBn:
      "বিবিএস ২০২৪–২৫ মোটা ধানের খামার-মূল্য (ছাঁটা চাল নয়)",
    localWholesaleBdt: 45,
    dhakaWholesaleBdt: 47,
    retailBdt: 49,
    retailRangeLabel: "৳48–50 coarse · ৳72–75 fine (DAM)",
    transportCostPerKgBdt: 1.4,
    spoilagePct: 1.5,
    priorityForDirectProcurement: true,
    priorityReasonEn:
      "High-volume staple; direct mill-to-retailer sacks cut multi-broker handling.",
    priorityReasonBn:
      "উচ্চ-পরিমাণ প্রধান খাদ্যশস্য; সরাসরি মিল থেকে খুচরা সরবরাহ ব্যয় কমায়।",
  },
  {
    id: "db-pointed-gourd",
    cropEn: "Pointed gourd (Potol)",
    cropBn: "পটল",
    category: "Vegetables & Tuber Crops",
    districtEn: "Jashore / Bogura",
    districtBn: "যশোর / বগুড়া",
    harvestSeasonEn: "Kharif & Early Rabi",
    harvestSeasonBn: "খরিফ ও আগাম রবি",
    unit: "kg",
    farmgateBdt: 44,
    farmgateSourceNoteEn: "Indicative below Dec 4 Jashore wholesale (৳50–55)",
    farmgateSourceNoteBn: "৪ ডিসে যশোর পাইকারি (৳৫০–৫৫)-এর নিচে আনুমানিক",
    localWholesaleBdt: 52.5,
    dhakaWholesaleBdt: 68,
    retailBdt: 85,
    retailRangeLabel: "৳70–100 (Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.82,
    spoilagePct: 7,
    priorityForDirectProcurement: false,
  },
  {
    id: "db-radish",
    cropEn: "Radish",
    cropBn: "মূলা",
    category: "Vegetables & Tuber Crops",
    districtEn: "Jashore / Cumilla",
    districtBn: "যশোর / কুমিল্লা",
    harvestSeasonEn: "Winter Rabi (Nov–Jan)",
    harvestSeasonBn: "শীতকালীন রবি (নভে–জানু)",
    unit: "kg",
    farmgateBdt: 25,
    farmgateSourceNoteEn: "Indicative below Dec 4 Jashore wholesale (৳30–35)",
    farmgateSourceNoteBn: "৪ ডিসে যশোর পাইকারি (৳৩০–৩৫)-এর নিচে আনুমানিক",
    localWholesaleBdt: 32.5,
    dhakaWholesaleBdt: 46,
    retailBdt: 60,
    retailRangeLabel: "৳50–70 (Dec 2026 Dhaka)",
    transportCostPerKgBdt: 1.75,
    spoilagePct: 6,
    priorityForDirectProcurement: false,
  },
  {
    id: "db-lentil",
    cropEn: "Lentil (Mosur)",
    cropBn: "মসুর ডাল",
    category: "Pulses, Oilseeds & Spices",
    districtEn: "Faridpur / Jashore / Kushtia",
    districtBn: "ফরিদপুর / যশোর / কুষ্টিয়া",
    harvestSeasonEn: "Rabi (Feb–Mar)",
    harvestSeasonBn: "রবি (ফেব্রু–মার্চ)",
    unit: "kg",
    farmgateBdt: 90.8,
    farmgateSourceNoteEn: "BBS FY24–25 harvest-time benchmark",
    farmgateSourceNoteBn: "বিবিএস ২০২৪–২৫ ফসল কাটার সময়ের দর",
    localWholesaleBdt: 105,
    dhakaWholesaleBdt: 118,
    retailBdt: 132,
    retailRangeLabel: "৳125–138 (Urban pulse retail)",
    transportCostPerKgBdt: 1.45,
    spoilagePct: 1,
    priorityForDirectProcurement: false,
  },
];

export const CROP_INVENTORY_GROUPS: CropInventoryGroup[] = [
  // 1. Vegetables & Tuber Crops
  {
    id: "inv-root",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Root & Tuber Vegetables",
    subGroupBn: "মূল ও কন্দজাতীয় সবজি",
    items: [
      { en: "Potato", bn: "আলু" },
      { en: "Sweet potato", bn: "মিষ্টি আলু" },
      { en: "Carrot", bn: "গাজর" },
      { en: "Radish", bn: "মূলা" },
      { en: "Turnip", bn: "শালগম" },
      { en: "Beetroot", bn: "বিট" },
    ],
  },
  {
    id: "inv-fruiting",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Fruiting Vegetables",
    subGroupBn: "ফলজাতীয় সবজি",
    items: [
      { en: "Eggplant", bn: "বেগুন" },
      { en: "Tomato", bn: "টমেটো" },
      { en: "Cucumber", bn: "শসা" },
      { en: "Bitter gourd", bn: "করলা" },
      { en: "Bottle gourd", bn: "লাউ" },
      { en: "Pumpkin", bn: "মিষ্টি কুমড়া" },
      { en: "Ash gourd", bn: "চালকুমড়া" },
    ],
  },
  {
    id: "inv-gourds",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Gourds",
    subGroupBn: "লতানো ও কুমড়া জাতীয় সবজি",
    items: [
      { en: "Pointed gourd", bn: "পটল" },
      { en: "Ridge gourd", bn: "ঝিঙা" },
      { en: "Sponge gourd", bn: "ধুন্দুল" },
      { en: "Snake gourd", bn: "চিচিঙ্গা" },
      { en: "Teasel gourd", bn: "কাঁকরোল" },
    ],
  },
  {
    id: "inv-beans",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Beans & Legumes",
    subGroupBn: "শিম ও শুঁটি জাতীয়",
    items: [
      { en: "Country bean", bn: "শিম" },
      { en: "Yardlong bean", bn: "বরবটি" },
      { en: "French bean", bn: "ফরাসি শিম" },
      { en: "Green pea", bn: "মটরশুঁটি" },
    ],
  },
  {
    id: "inv-brassicas",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Brassicas",
    subGroupBn: "কপি গোত্রীয় সবজি",
    items: [
      { en: "Cauliflower", bn: "ফুলকপি" },
      { en: "Cabbage", bn: "বাঁধাকপি" },
      { en: "Broccoli", bn: "ব্রকলি" },
      { en: "Kohlrabi", bn: "ওলকপি" },
    ],
  },
  {
    id: "inv-leafy",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Leafy Vegetables",
    subGroupBn: "শাকসবজি",
    items: [
      { en: "Spinach", bn: "পালংশাক" },
      { en: "Red amaranth", bn: "লালশাক" },
      { en: "Green amaranth", bn: "ডাঁটাশাক" },
      { en: "Water spinach", bn: "কলমিশাক" },
      { en: "Malabar spinach", bn: "পুঁইশাক" },
      { en: "Mustard greens", bn: "সরিষাশাক" },
    ],
  },
  {
    id: "inv-other-veg",
    macroCategory: "Vegetables & Tuber Crops",
    subGroupEn: "Other Vegetables",
    subGroupBn: "অন্যান্য সবজি",
    items: [
      { en: "Okra", bn: "ঢেঁড়স" },
      { en: "Taro", bn: "কচু" },
      { en: "Taro stem", bn: "কচুর লতি" },
      { en: "Green banana", bn: "কাঁচকলা" },
      { en: "Green papaya", bn: "কাঁচা পেঁপে" },
      { en: "Drumstick", bn: "সজনে ডাঁটা" },
    ],
  },
  // 2. Grains & Cereals
  {
    id: "inv-grains",
    macroCategory: "Grains & Cereals",
    subGroupEn: "Cereals & Main Production Seasons",
    subGroupBn: "খাদ্যশস্য ও প্রধান উৎপাদন মৌসুম",
    items: [
      { en: "Aus rice", bn: "আউশ ধান", detailEn: "Aus season", detailBn: "আউশ" },
      { en: "Aman rice", bn: "আমন ধান", detailEn: "Aman season", detailBn: "আমন" },
      { en: "Boro rice", bn: "বোরো ধান", detailEn: "Boro season", detailBn: "বোরো" },
      { en: "Wheat", bn: "গম", detailEn: "Rabi", detailBn: "রবি" },
      { en: "Maize", bn: "ভুট্টা", detailEn: "Rabi & Kharif", detailBn: "রবি ও অন্যান্য" },
      { en: "Barley", bn: "যব", detailEn: "Rabi (limited)", detailBn: "রবি (সীমিত)" },
      { en: "Millet", bn: "বাজরা", detailEn: "Limited", detailBn: "সীমিত" },
      { en: "Sorghum", bn: "জোয়ার", detailEn: "Limited", detailBn: "সীমিত" },
    ],
  },
  // 3. Pulses, Oilseeds & Spices
  {
    id: "inv-pulses",
    macroCategory: "Pulses, Oilseeds & Spices",
    subGroupEn: "Pulses",
    subGroupBn: "ডালজাতীয় ফসল",
    items: [
      { en: "Lentil", bn: "মসুর" },
      { en: "Mung bean", bn: "মুগ" },
      { en: "Black gram", bn: "মাসকলাই" },
      { en: "Grass pea", bn: "খেসারি" },
      { en: "Chickpea", bn: "ছোলা" },
      { en: "Pigeon pea", bn: "অড়হর" },
      { en: "Field pea", bn: "মটর" },
    ],
  },
  {
    id: "inv-oilseeds",
    macroCategory: "Pulses, Oilseeds & Spices",
    subGroupEn: "Oilseeds",
    subGroupBn: "তৈলবীজ",
    items: [
      { en: "Mustard", bn: "সরিষা" },
      { en: "Sesame", bn: "তিল" },
      { en: "Groundnut", bn: "চিনাবাদাম" },
      { en: "Soybean", bn: "সয়াবিন" },
      { en: "Linseed", bn: "তিসি" },
      { en: "Sunflower", bn: "সূর্যমুখী" },
    ],
  },
  {
    id: "inv-spices",
    macroCategory: "Pulses, Oilseeds & Spices",
    subGroupEn: "Spices",
    subGroupBn: "মসলা জাতীয় ফসল",
    items: [
      { en: "Onion", bn: "পেঁয়াজ" },
      { en: "Garlic", bn: "রসুন" },
      { en: "Ginger", bn: "আদা" },
      { en: "Turmeric", bn: "হলুদ" },
      { en: "Chilli", bn: "মরিচ" },
      { en: "Coriander", bn: "ধনিয়া" },
      { en: "Cumin", bn: "জিরা" },
    ],
  },
  // 4. Fruits & Cash Crops
  {
    id: "inv-fruits",
    macroCategory: "Fruits & Cash Crops",
    subGroupEn: "Major Fruits & Growing Areas",
    subGroupBn: "প্রধান ফল ও উৎপাদন অঞ্চল",
    items: [
      { en: "Mango", bn: "আম", detailEn: "Rajshahi, Chapainawabganj, Naogaon", detailBn: "রাজশাহী, চাঁপাইনবাবগঞ্জ, নওগাঁ" },
      { en: "Banana", bn: "কলা", detailEn: "Bogura, Rangpur, Narsingdi", detailBn: "বগুড়া, রংপুর, নরসিংদী" },
      { en: "Jackfruit", bn: "কাঁঠাল", detailEn: "Gazipur, Tangail, Mymensingh", detailBn: "গাজীপুর, টাঙ্গাইল, ময়মনসিংহ" },
      { en: "Litchi", bn: "লিচু", detailEn: "Dinajpur, Pabna, Rajshahi", detailBn: "দিনাজপুর, পাবনা, রাজশাহী" },
      { en: "Pineapple", bn: "আনারস", detailEn: "Tangail, Moulvibazar", detailBn: "টাঙ্গাইল, মৌলভীবাজার" },
      { en: "Guava", bn: "পেয়ারা", detailEn: "Barishal, Jashore, Pirojpur", detailBn: "বরিশাল, যশোর, পিরোজপুর" },
      { en: "Papaya", bn: "পেঁপে", detailEn: "Nationwide", detailBn: "সারাদেশে" },
      { en: "Watermelon", bn: "তরমুজ", detailEn: "Bhola, Patuakhali, Khulna", detailBn: "ভোলা, পটুয়াখালী, খুলনা" },
      { en: "Coconut", bn: "নারিকেল", detailEn: "Coastal districts", detailBn: "উপকূলীয় জেলাসমূহ" },
      { en: "Lemon", bn: "লেবু", detailEn: "Sylhet, Chattogram", detailBn: "সিলেট, চট্টগ্রাম" },
      { en: "Dragon fruit", bn: "ড্রাগন ফল", detailEn: "Various districts", detailBn: "বিভিন্ন জেলায়" },
      { en: "Orange", bn: "কমলা", detailEn: "Sylhet, Bandarban", detailBn: "সিলেট, বান্দরবান" },
      { en: "Jujube", bn: "বরই", detailEn: "Nationwide", detailBn: "সারাদেশে" },
      { en: "Pomelo", bn: "জাম্বুরা", detailEn: "Sylhet, Barishal", detailBn: "সিলেট, বরিশাল" },
      { en: "Avocado", bn: "অ্যাভোকাডো", detailEn: "Limited cultivation", detailBn: "সীমিত চাষ" },
    ],
  },
  {
    id: "inv-cash-crops",
    macroCategory: "Fruits & Cash Crops",
    subGroupEn: "Fibre, Sugar & Industrial Crops",
    subGroupBn: "তন্তু, চিনি ও অর্থকরী ফসল",
    items: [
      { en: "Jute", bn: "পাট", detailEn: "Faridpur, Jashore, Rangpur", detailBn: "ফরিদপুর, যশোর, রংপুর" },
      { en: "Sugarcane", bn: "আখ", detailEn: "Natore, Pabna, Chuadanga", detailBn: "নাটোর, পাবনা, চুয়াডাঙ্গা" },
      { en: "Tobacco", bn: "তামাক", detailEn: "Kushtia, Rangpur", detailBn: "কুষ্টিয়া, রংপুর" },
      { en: "Tea", bn: "চা", detailEn: "Sylhet, Moulvibazar, Panchagarh", detailBn: "সিলেট, মৌলভীবাজার, পঞ্চগড়" },
      { en: "Cotton", bn: "তুলা", detailEn: "Various districts", detailBn: "বিভিন্ন জেলায়" },
      { en: "Betel leaf", bn: "পান", detailEn: "Chattogram, Barishal", detailBn: "চট্টগ্রাম, বরিশাল" },
      { en: "Betel nut", bn: "সুপারি", detailEn: "Coastal districts", detailBn: "উপকূলীয় জেলাসমূহ" },
    ],
  },
];

export const SUPPLY_CHAIN_STEPS = [
  {
    step: "01",
    actorEn: "Farmer",
    actorBn: "কৃষক",
    descEn: "Harvesting, initial sorting, and farmgate dispatch",
    descBn: "ফসল সংগ্রহ, প্রাথমিক বাছাই ও খামার পর্যায়ে বিক্রি",
  },
  {
    step: "02",
    actorEn: "Local collector / Faria",
    actorBn: "ফড়িয়া / স্থানীয় সংগ্রাহক",
    descEn: "Collects smaller lots from scattered village plots",
    descBn: "গ্রাম থেকে ছোট ছোট লট সংগ্রহ করে",
  },
  {
    step: "03",
    actorEn: "Local wholesaler / আড়তদার",
    actorBn: "স্থানীয় আড়তদার / পাইকার",
    descEn: "Bulk aggregation (e.g. Satmail–Barinagar, Jashore)",
    descBn: "বড় লটে ক্রয়-বিক্রয় (যেমন যশোর সাতমাইল–বারিনগর)",
  },
  {
    step: "04",
    actorEn: "Transport & distribution",
    actorBn: "পরিবহন ও বণ্টন",
    descEn: "৳19,000–20,000 per 11-tonne truck load (Jashore → Dhaka)",
    descBn: "১১ টন ট্রাকে ৳১৯,০০০–২০,০০০ (যশোর → ঢাকা)",
  },
  {
    step: "05",
    actorEn: "Urban wholesaler",
    actorBn: "শহরের পাইকারি আড়ত",
    descEn: "City wholesale hub distribution & grading",
    descBn: "শহরের বড় পাইকারি বাজারে বণ্টন",
  },
  {
    step: "06",
    actorEn: "Retailer → Consumer",
    actorBn: "খুচরা বিক্রেতা → ভোক্তা",
    descEn: "Final consumer purchase (often 2× wholesale rate)",
    descBn: "চূড়ান্ত ক্রেতা ক্রয় (প্রায়ই পাইকারির দ্বিগুণ)",
  },
];
