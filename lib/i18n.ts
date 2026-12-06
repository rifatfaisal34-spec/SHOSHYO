import type { BangladeshDivision } from "./marketplace-data";

export type Language = "en" | "bn";

export const DIVISION_LABELS: Record<
  BangladeshDivision | "All",
  { en: string; bn: string }
> = {
  All: { en: "All Bangladesh (8 Divisions)", bn: "সারা বাংলাদেশ (৮ বিভাগ)" },
  Dhaka: { en: "Dhaka Division", bn: "ঢাকা বিভাগ" },
  Chattogram: { en: "Chattogram Division", bn: "চট্টগ্রাম বিভাগ" },
  Rajshahi: { en: "Rajshahi Division", bn: "রাজশাহী বিভাগ" },
  Khulna: { en: "Khulna Division", bn: "খুলনা বিভাগ" },
  Rangpur: { en: "Rangpur Division", bn: "রংপুর বিভাগ" },
  Sylhet: { en: "Sylhet Division", bn: "সিলেট বিভাগ" },
  Barishal: { en: "Barishal Division", bn: "বরিশাল বিভাগ" },
  Mymensingh: { en: "Mymensingh Division", bn: "ময়মনসিংহ বিভাগ" },
};

export const CATEGORY_LABELS: Record<string, { en: string; bn: string }> = {
  All: { en: "All", bn: "সব" },
  "Fresh Produce": { en: "Fresh Produce", bn: "তাজা সবজি ও ফল" },
  "Grains & Pulses": { en: "Grains & Pulses", bn: "চাল ও ডাল" },
  "Seeds & Seedlings": { en: "Seeds & Seedlings", bn: "বীজ ও চারা" },
  "Pesticides & Crop Protection": {
    en: "Pesticides & Crop Protection",
    bn: "বালাইনাশক ও ফসল সুরক্ষা",
  },
  "Fertilizers & Soil Nutrition": {
    en: "Fertilizers & Soil Nutrition",
    bn: "সার ও মাটির পুষ্টি",
  },
  "Farming Equipment": {
    en: "Farming Equipment",
    bn: "কৃষি যন্ত্রপাতি ও সেচ",
  },
};

export const ROLE_LABELS: Record<string, { en: string; bn: string }> = {
  Farmer: { en: "Farmer", bn: "কৃষক" },
  "Input Supplier": { en: "Input Supplier", bn: "ডিলার ও সরবরাহকারী" },
  "Retail Cooperative": { en: "Retail Cooperative", bn: "খুচরা ও পাইকারি সমবায়" },
};

export const LISTING_BN: Record<
  string,
  { title: string; unit: string; gradeLabel: string; description: string }
> = {
  "lot-brinjal-01": {
    title: "গোল বেগুন",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · পোকামুক্ত",
    description:
      "জামালপুরের চরাঞ্চল থেকে সকালে তোলা গোল বেগুন। খামারে ডিজিটাল পাল্লায় মেপে বাঁশের ঝুড়িতে সাজানো, পিকআপের সময়ই বিকাশে দাম পরিশোধ।",
  },
  "lot-sheem-02": {
    title: "শিম",
    unit: "৪০ কেজি ঝুড়ি",
    gradeLabel: "এ-গ্রেড · বাছাইকৃত",
    description:
      "সাতমাইল–বারিনগর মাঠ থেকে বাছাই করা শিম। মাঝখানের আড়তের বাড়তি খরচ ছাড়াই সরাসরি খামার থেকে দোকানে।",
  },
  "lot-phulkopi-16": {
    title: "ফুলকপি",
    unit: "প্রতি পিস",
    gradeLabel: "এ-গ্রেড · আঁটসাঁট ফুল",
    description:
      "সিঙ্গাইরের ক্ষেত থেকে সকালে কাটা ফুলকপি। পাতাসহ বাছাই করে সরাসরি খামার-দরে সরবরাহ।",
  },
  "lot-chilli-tomato-03": {
    title: "কাঁচা মরিচ",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · ওজন যাচাইকৃত",
    description:
      "সকাল ৮টার আগে তোলা কাঁচা মরিচ। কোনো ঢলতা বা বাড়তি ওজন কাটা ছাড়াই সরাসরি খামারের দরে।",
  },
  "lot-tomato-17": {
    title: "টমেটো",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · থেঁতলানোমুক্ত",
    description:
      "কুমিল্লার মাঠ থেকে তোলা টমেটো। নিচের টমেটো যাতে থেঁতলে না যায় সেজন্য অগভীর ক্রেটে সাজিয়ে সরাসরি ডেলিভারি।",
  },
  "lot-potato-potol-04": {
    title: "আলু",
    unit: "৫০ কেজি বস্তা",
    gradeLabel: "এ-গ্রেড · সদ্য তোলা",
    description:
      "মুন্সিগঞ্জের ক্ষেত থেকে তোলা আলু। কোল্ড স্টোরেজের ঝামেলা ছাড়াই চটের বস্তায় সরাসরি ডেলিভারি।",
  },
  "lot-potol-18": {
    title: "পটল",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · বাছাইকৃত",
    description:
      "ঈশ্বরদী চরাঞ্চলের ক্ষেত থেকে তোলা পটল, সরাসরি পিকআপের জন্য ঝুড়িতে সাজানো।",
  },
  "lot-lau-19": {
    title: "লাউ",
    unit: "প্রতি পিস",
    gradeLabel: "এ-গ্রেড · প্রায় ১.৫ কেজি",
    description:
      "শ্রীমঙ্গলের মাচা থেকে সকালে কাটা লাউ, কোনো বাড়তি আড়ত খরচ ছাড়াই সরাসরি খামার থেকে।",
  },
  "lot-onion-20": {
    title: "পেঁয়াজ",
    unit: "৫০ কেজি বস্তা",
    gradeLabel: "এ-গ্রেড · শুকনো ও বাছাইকৃত",
    description:
      "সুজানগরের খামার থেকে সরাসরি বাছাই করা পেঁয়াজ, হাওয়া চলাচলযোগ্য বস্তায় পিকআপের জন্য প্রস্তুত।",
  },
  "lot-pumpkin-21": {
    title: "মিষ্টি কুমড়া",
    unit: "প্রতি পিস",
    gradeLabel: "এ-গ্রেড · প্রায় ৩ কেজি",
    description:
      "বাকেরগঞ্জের চরাঞ্চল থেকে তোলা মিষ্টি কুমড়া, সরাসরি খামার-দরে ক্রেতাদের জন্য।",
  },
  "lot-bittergourd-22": {
    title: "করলা",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · সকালে তোলা",
    description:
      "শিবপুরের ক্ষেত থেকে সকালে তোলা করলা, বাছাই করে হাওয়া চলাচলযোগ্য ক্রেটে প্যাক করা।",
  },
  "lot-kakrol-23": {
    title: "কাঁকরোল",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · সরাসরি সংগ্রহ",
    description:
      "বিজয়নগর থেকে তোলা কাঁকরোল, ঢাকা–চট্টগ্রাম রুটে দ্রুত পরিবহনের জন্য অগভীর ক্রেটে সাজানো।",
  },
  "lot-capsicum-24": {
    title: "ক্যাপসিকাম",
    unit: "কেজি",
    gradeLabel: "এ-গ্রেড · শেড-নেট চাষ",
    description:
      "কাপাসিয়ার শেড-নেট বাগান থেকে তোলা ক্যাপসিকাম, ক্রেটে যত্নসহকারে সাজানো।",
  },
  "lot-lemon-25": {
    title: "লেবু",
    unit: "১০০ পিস",
    gradeLabel: "এ-গ্রেড · বাগান গণনা",
    description:
      "শ্রীমঙ্গলের বাগান থেকে তোলা লেবু, শস্য কেন্দ্রে গুনে ঝুড়িতে সাজানো।",
  },
  "lot-rice-02": {
    title: "সুগন্ধি সরু কাটারিভোগ সোনালী চাল",
    unit: "২৫ কেজি বস্তা",
    gradeLabel: "এ-গ্রেড · ১২.৫% আর্দ্রতা",
    description:
      "সরাসরি মিল থেকে ছাঁটা সুগন্ধি সরু চাল। ১৩% এর নিচে আর্দ্রতা মেপে ২৫ কেজির চটের বস্তায় সিল করা।",
  },
  "lot-seeds-03": {
    title: "উচ্চফলনশীল হাইব্রিড ভুট্টা বীজ",
    unit: "১ কেজি প্যাকেট",
    gradeLabel: "৯৪% গজানো পরীক্ষা পাস",
    description:
      "ভালো ফলনের জন্য পরীক্ষা করা হাইব্রিড ভুট্টার বীজ। বপনের দূরত্বের নিয়মসহ হাওয়া-নিরোধী প্যাকেটে সরবরাহ।",
  },
  "lot-compost-04": {
    title: "জৈব ভার্মিকম্পোস্ট (কেঁচো সার)",
    unit: "৫ কেজি ব্যাগ",
    gradeLabel: "পুষ্টিমান পরীক্ষিত",
    description:
      "মিহি ছাঁকা খাঁটি কেঁচো সার, যা মাটির রস ধরে রাখে এবং সবজি ও ফল গাছের শিকড় মজবুত করে।",
  },
  "lot-mango-05": {
    title: "গাছে পাকা হিমসাগর আম",
    unit: "১০ কেজি ক্রেট",
    gradeLabel: "কার্বাইডমুক্ত · বাগান থেকে",
    description:
      "কোনো রাসায়নিক ছাড়া গাছে পাকা হিমসাগর আম পাতা বিছানো কাঠের ক্রেটে সরাসরি বাগান থেকে পাঠানো হয়।",
  },
  "lot-drip-06": {
    title: "ড্রিপ সেচ সেট (২৫ শতাংশ জমির জন্য)",
    unit: "সম্পূর্ণ সেট",
    gradeLabel: "টেকসই ১৬ মিমি পাইপ",
    description:
      "কম খরচে সবজি ক্ষেতে ফোঁটায় ফোঁটায় পানি দেওয়ার সম্পূর্ণ সেট (ফিল্টার, পাইপ ও ভাল্বসহ)।",
  },
  "lot-pheromone-07": {
    title: "ফলের মাছি পোকার ফেরোমন ফাঁদ (১০টি)",
    unit: "১০টির প্যাক",
    gradeLabel: "বিষমুক্ত সুরক্ষা",
    description:
      "কীটনাশক স্প্রে না করেই টমেটো, বেগুন, লাউ ও আমের মাছি পোকা দমনের সহজ ফেরোমন ফাঁদ।",
  },
  "lot-seeds-paddy-08": {
    title: "ব্রি ধান-৫০ (বাংলামতি) ধানের বীজ",
    unit: "১০ কেজি বস্তা",
    gradeLabel: "বিএডিসি ট্যাগ · ৯৫% বিশুদ্ধতা",
    description:
      "গজানোর হার যাচাইকৃত সুগন্ধি ব্রি ধান-৫০ ধানের বীজ। বীজতলায় ভেজানোর সহজ নিয়মসহ ১০ কেজির বস্তায়।",
  },
  "lot-seeds-winter-09": {
    title: "বারি হাইব্রিড বেগুনের বীজ",
    unit: "১০০ গ্রাম টিন",
    gradeLabel: "বারি হাইব্রিড · ঢলে পড়া রোধী",
    description:
      "দেশের বিভিন্ন অঞ্চলের দোআঁশ মাটির উপযোগী ব্যাকটেরিয়াজনিত ঢলে পড়া রোগ-সহনশীল বেগুনের বীজ।",
  },
  "lot-pest-neem-10": {
    title: "খাঁটি নিম তেল জৈব বালাইনাশক (অ্যাজাডাইরেকটিন)",
    unit: "১ লিটার বোতল",
    gradeLabel: "১৫০০ পিপিএম · কৃষি বিভাগ অনুমোদিত",
    description:
      "বেগুন, শিম ও মরিচের সাদামাছি, জাবপোকা ও মাকড় দমনে কার্যকর এবং বিষাক্ত অবশিষ্টাংশ ছাড়াই ফসল সুরক্ষা দেয়।",
  },
  "lot-pest-blight-11": {
    title: "কপার অক্সিক্লোরাইড ৫০ ডব্লিউপি ছত্রাকনাশক",
    unit: "৫০০ গ্রাম প্যাকেট",
    gradeLabel: "৫০% ডব্লিউপি · কুয়াশা সুরক্ষা",
    description:
      "শীতের কুয়াশায় আলু ও টমেটোর মড়ক বা নাবি ধসা এবং পাতার দাগ রোগ ঠেকাতে ছত্রাকনাশক পাউডার।",
  },
  "lot-fert-micro-12": {
    title: "চিলেটেড জিংক (Zn) অনুখাদ্য সার",
    unit: "১ কেজি প্যাক",
    gradeLabel: "ইডিটিএ চিলেটেড জিংক ১২%",
    description:
      "ধানের খয়রা রোগ দূর করতে ও শীতকালীন সবজির চারা সতেজ রাখতে পানিতে দ্রবণীয় চিলেটেড জিংক সার।",
  },
  "lot-fert-npk-13": {
    title: "এনপিকে ১৫-১৫-১৫ দানা সার",
    unit: "২৫ কেজি বস্তা",
    gradeLabel: "ধীরে কাজ করা ১৫-১৫-১৫",
    description:
      "মাটির উর্বরতা ধরে রেখে সবজি ও শস্যের শিকড় ও ফলন বাড়াতে সুষম এনপিকে দানা সার।",
  },
  "lot-equip-sprayer-14": {
    title: "১৬ লিটার রিচার্জেবল ব্যাটারি স্প্রে মেশিন",
    unit: "সম্পূর্ণ মেশিন",
    gradeLabel: "১২ ভোল্ট · ৪টি পিতলের নজেল",
    description:
      "এক চার্জে ১২ ট্যাংক স্প্রে করার সুবিধাযুক্ত মজবুত পিঠে নেওয়া স্প্রেয়ার, যা সময় ও শ্রম বাঁচায়।",
  },
  "lot-equip-scale-15": {
    title: "১০০ কেজি ডিজিটাল ঝুলন্ত পাল্লা",
    unit: "প্রতি পিস",
    gradeLabel: "±২০ গ্রাম সঠিক ওজন · স্টিল হুক",
    description:
      "পিকআপের সময় আড়তের ঢলতা বা ওজন কাটা বন্ধ করতে ক্ষেতেই সঠিক ওজন মাপার ডিজিটাল পাল্লা।",
  },
};

export const MARKET_RATES_BN: Record<
  string,
  { commodity: string; grade: string; origin: string; unit: string; supplyState: string }
> = {
  "rate-1": {
    commodity: "শিম",
    grade: "এ-গ্রেড",
    origin: "যশোর / কুমিল্লা",
    unit: "কেজি",
    supplyState: "মৌসুমি",
  },
  "rate-2": {
    commodity: "গোল বেগুন",
    grade: "এ-গ্রেড",
    origin: "জামালপুর / বগুড়া",
    unit: "কেজি",
    supplyState: "স্বাভাবিক",
  },
  "rate-3": {
    commodity: "পটল",
    grade: "এ-গ্রেড",
    origin: "পাবনা / যশোর",
    unit: "কেজি",
    supplyState: "স্বাভাবিক",
  },
  "rate-4": {
    commodity: "কাঁচা মরিচ",
    grade: "এ-গ্রেড",
    origin: "বগুড়া / পঞ্চগড়",
    unit: "কেজি",
    supplyState: "মৌসুমি",
  },
  "rate-5": {
    commodity: "আমন চিকন চাল (ছাঁটা)",
    grade: "ডিএএম বাজারদর",
    origin: "দিনাজপুর / শেরপুর",
    unit: "কেজি",
    supplyState: "পর্যাপ্ত",
  },
  "rate-6": {
    commodity: "আলু",
    grade: "এ-গ্রেড",
    origin: "মুন্সিগঞ্জ / রংপুর",
    unit: "কেজি",
    supplyState: "মৌসুমি",
  },
};

export const BUYER_DEMAND_BN: Record<
  string,
  { buyerName: string; buyerRole: string; cropRequested: string; quantityNeeded: string; unit: string; deliveryUpazila: string; pickupWindow: string }
> = {
  "req-1": {
    buyerName: "কারওয়ান বাজার ফ্রেশ মার্ট",
    buyerRole: "খুচরা ও পাইকারি ক্রেতা",
    cropRequested: "শিম",
    quantityNeeded: "৫০০ কেজি",
    unit: "কেজি",
    deliveryUpazila: "যশোর / ঢাকা করিডোর",
    pickupWindow: "মঙ্গল ও শুক্রবার সকাল ৬টা",
  },
  "req-2": {
    buyerName: "চট্টগ্রাম পাহাড়তলী খুচরা সমবায়",
    buyerRole: "পাইকারি সমবায়",
    cropRequested: "টমেটো ও গোল বেগুন",
    quantityNeeded: "৩৫০ কেজি",
    unit: "কেজি",
    deliveryUpazila: "কুমিল্লা / জামালপুর",
    pickupWindow: "আগামী ৪৮ ঘণ্টার মধ্যে",
  },
  "req-3": {
    buyerName: "উত্তরা ও সিলেট কমিউনিটি কিচেন",
    buyerRole: "ক্রেতা গোষ্ঠী",
    cropRequested: "সুগন্ধি সোনালী চাল (২৫ কেজি বস্তা)",
    quantityNeeded: "২০ বস্তা (৫০০ কেজি)",
    unit: "২৫ কেজি বস্তা",
    deliveryUpazila: "সারাদেশে ডেলিভারি",
    pickupWindow: "প্রতি সপ্তাহে নিয়মিত অর্ডার",
  },
};

export const PILOT_TX_BN: Record<
  string,
  { cropOrInput: string; paymentChannel: string; qaStatus: string; stakeholderFeedback: string }
> = {
  "PLT-001": {
    cropOrInput: "শিম (১০ ঝুড়ি · ৪০০ কেজি · যশোর)",
    paymentChannel: "পিকআপে বিকাশ",
    qaStatus: "ওজন ও এ-গ্রেড যাচাইকৃত",
    stakeholderFeedback:
      "ট্রাক ছাড়ার আগেই কৃষক বিকাশে পুরো ৳১৮,৪০০ পেয়েছেন; আড়তের তুলনায় ক্রেতার ১৬% খরচ বেঁচেছে।",
  },
  "PLT-002": {
    cropOrInput: "আলু ও গোল বেগুন (২০০ কেজি · এ-গ্রেড)",
    paymentChannel: "পিকআপে বিকাশ",
    qaStatus: "ওজন ও এ-গ্রেড যাচাইকৃত",
    stakeholderFeedback:
      "পিকআপে কোনো ঢলতা কাটা হয়নি; ঢাকা ও চট্টগ্রামের ক্রেতারা প্রতি সপ্তাহে নিয়মিত অর্ডার দিয়েছেন।",
  },
};

export const RESEARCH_QUOTES_BN: Record<
  string,
  { speaker: string; role: string; location: string; quote: string; metricTakeaway: string }
> = {
  "q-1": {
    speaker: "মোঃ আব্দুল করিম",
    role: "সবজি চাষি (৩.৫ একর)",
    location: "যশোর ও রাজশাহী অঞ্চল",
    quote:
      "স্থানীয় আড়তে মণে ২ কেজি করে ঢলতা কাটে, আর টাকা পেতে ৪ দিন ঘুরতে হয়। শস্য যদি ঠিক ওজন মেপে পিকআপের সময়ই বিকাশে টাকা দেয়, তবে ৪% কমিশন দিয়েও লট প্রতি ৳৪০০–৬০০ বেশি হাতে থাকে।",
    metricTakeaway: "ঢলতা না কাটায় কৃষকের আয় +১৩% বেশি",
  },
  "q-2": {
    speaker: "শারমিন আক্তার",
    role: "সবজি ও মুদি দোকানদার",
    location: "ঢাকা ও চট্টগ্রাম খুচরা রুট",
    quote:
      "দামের চেয়ে বড় লোকসান হয় বস্তার নিচে থেঁতলানো সবজিতে। খামারে মান যাচাই করে পাঠালে নষ্ট কম হয়, তাই একই কৃষক দল থেকে বারবার নিতে ভরসা পাই।",
    metricTakeaway: "নষ্টের হার ~১৪% থেকে ৪%-এর নিচে",
  },
  "q-3": {
    speaker: "রফিকুল ইসলাম",
    role: "বীজ ও সার ডিলার",
    location: "গাজীপুর ও ময়মনসিংহ করিডোর",
    quote:
      "ফসল ঠিকমতো বিক্রি হবে কি না তা না জানলে কৃষক ভালো বীজ নিতে ভয় পান। ফসল সংগ্রহের সাথে বীজ যোগ করলে আমাদের বিক্রি বাড়ে এবং ৩.৫%–৪% কমিশন সহজেই দেওয়া যায়।",
    metricTakeaway: "নিশ্চিত অর্ডারে ৩.৫%–৪% ডিলার কমিশন",
  },
};

export const PHASES_BN: Record<
  number,
  { title: string; status: string; objective: string; deliverables: string[]; exitGate: string }
> = {
  1: {
    title: "সারাদেশের চাহিদা যাচাই",
    status: "সম্পন্ন",
    objective:
      "সরাসরি সাক্ষাৎকারের মাধ্যমে দেশের বিভিন্ন অঞ্চলের কৃষক ও দোকানদারদের প্রকৃত সমস্যা এবং লাভের হিসাব যাচাই করা।",
    deliverables: [
      "দেশের প্রধান কৃষি অঞ্চল ও শহরের ১৮ জন কৃষক এবং ১০ জন খুচরা বিক্রেতার সাক্ষাৎকার গ্রহণ",
      "পিকআপে বিকাশ পেমেন্ট ও ঢলতামুক্ত ওজনের চাহিদা নথিভুক্তকরণ",
      "আড়তদার, ফসল ও সদাইয়ের সাথে কৃষকের নিট আয়ের তুলনা",
    ],
    exitGate: "৭০%+ কৃষকের ≥১০% বাড়তি আয়ের নিশ্চয়তা",
  },
  2: {
    title: "আঞ্চলিক সরবরাহ ও ক্রেতা ক্লাস্টার গড়ে তোলা",
    status: "চলমান পাইলট",
    objective:
      "৮ বিভাগের যাচাইকৃত কৃষক ক্লাস্টারের সাথে নিয়মিত পাইকারি ও খুচরা ক্রেতাদের সংযুক্ত করে সরবরাহ ও চাহিদার সামঞ্জস্য তৈরি করা।",
    deliverables: [
      "৮ বিভাগের তাজা সবজি, চাল, আম এবং প্রত্যয়িত বীজ-সার লট যুক্ত করা",
      "নিয়মিত কেনেন এমন পাইকারি, খুচরা সমবায় ও কমিউনিটি ক্রেতা যুক্ত করা",
      "২৫ ও ৫০ কেজির ঝুড়ি/বস্তায় একক ওজন ও গ্রেড-এ মান নির্ধারণ",
    ],
    exitGate: "আঞ্চলিক করিডোরগুলোতে সক্রিয় লট ও নিয়মিত ক্রেতা",
  },
  3: {
    title: "বাস্তব পিকআপ লেনদেন সম্পন্ন করা",
    status: "চলমান পাইলট",
    objective:
      "আঞ্চলিক কেন্দ্রগুলোতে ডিজিটাল ওজন, গ্রেড পরীক্ষা ও বিকাশে তাৎক্ষণিক পেমেন্টসহ বাস্তব লেনদেন পরিচালনা করা।",
    deliverables: [
      "পিকআপের সময় পাল্লায় ওজন ও গ্রেড-এ মান পরীক্ষা",
      "গাড়ি ছাড়ার আগেই বিকাশ মার্চেন্ট/এজেন্টের মাধ্যমে কৃষককে পেমেন্ট",
      "মোট বিক্রি, কমিশন, গাড়ি ভাড়া ও ক্রেতা-বিক্রেতার মতামত লিখে রাখা",
    ],
    exitGate: "৫%-এর কম পচনসহ বাস্তব লেনদেন সম্পন্ন",
  },
  4: {
    title: "আয় ও আন্তঃজেলা পরিবহন খরচ যাচাই",
    status: "পরবর্তী ধাপ",
    objective:
      "৩.৫%–৫% কমিশন কাঠামো এবং লট-প্রতি গাড়ি ভাড়া হিসাব করে লাভজনক ব্রেক-ইভেন নিশ্চিত করা।",
    deliverables: [
      "ফসল ও উপকরণ জুড়ে ৩.৫%–৫% দরভিত্তিক কমিশন চালু",
      "মাসিক খরচের বিপরীতে কতগুলো লট হলে ব্রেক-ইভেন হয় তা নির্ধারণ",
      "ভ্যান পিকআপ বনাম আঞ্চলিক হাব ড্রপ-অফের খরচ ভাগ করে দেওয়া",
    ],
    exitGate: "গাড়ি ভাড়া বাদ দিয়ে প্রতি লটে নিট আয় নিশ্চিত হওয়া",
  },
  5: {
    title: "সারা বাংলাদেশে নেটওয়ার্ক সম্প্রসারণ",
    status: "পরিকল্পিত",
    objective:
      "নিয়মিত অর্ডার ও কৃষি সামগ্রী বিক্রির মাধ্যমে দেশের ৬৪ জেলায় টেকসই নেটওয়ার্ক গড়ে তোলা।",
    deliverables: [
      "সারা দেশে বীজ, জৈব সার ও ড্রিপ সেচে ৩.৫%–৪% ডিলার কমিশন চালু",
      "সাপ্তাহিক নিয়মিত অর্ডার ও ডিজিটাল রসিদ সুবিধা চালু",
      "৮টি বিভাগীয় সংগ্রহ কেন্দ্রকে সমন্বিত পরিবহনে সংযুক্ত করা",
    ],
    exitGate: "৬০%+ ক্রেতার পুনরায় অর্ডার ও দেশজুড়ে উভয় দিক থেকে আয়",
  },
};

export const UI_TEXT = {
  en: {
    brand: "SHOSHYO",
    nav: {
      marketplace: "Marketplace",
      inputs: "Farm Inputs",
      prices: "Market Prices",
      advisory: "Advisory & Hubs",
      sell: "Sell a Lot",
      pilot: "Operations",
      basket: "Basket",
    },
    hero: {
      kicker: "Two-Way Agricultural Marketplace · Bangladesh",
      title: "Farm inputs and fresh harvests, settled in the open.",
      subtitle:
        "SHOSHYO connects farmers, input suppliers, retailers, and consumers across Bangladesh with tiered 3.5%–5% transparent commissions, digital scale verification, and instant bKash payment upon pickup.",
      ctaPrimary: "Browse Marketplace",
      ctaSecondary: "Sell Your Harvest",
      ctaPilot: "Operations & Economics",
      stat1Label: "All 8 divisions of Bangladesh connected",
      stat2Label: "Tiered commission (vs. 12% aratdar cuts)",
      stat3Value: "bKash Pickup",
      stat3Label: "Settled on scale & Grade A verification",
      stat4Suffix: "Verified Lots",
      stat4Label: "Executed nationwide transactions logged",
    },
    marketplace: {
      title: "Direct Marketplace",
      subtitle:
        "Browse farmer harvests and verified seeds, crop protection, fertilizers, and farm equipment across Bangladesh in one place.",
      pilotFilterActive: "All Bangladesh (8 Divisions)",
      pilotFilterIdle: "Filter by Division",
      dirAll: "All Products",
      dirProduce: "Farmer Harvests",
      dirInputs: "Farm Inputs & Gear",
      searchPlaceholder: "Search crops, seeds, pesticides, gear, or district",
      allCategories: "All Categories",
      allSellers: "All Sellers",
      farmers: "Farmers",
      suppliers: "Input Suppliers",
      coops: "Retail Cooperatives",
      sortFeatured: "Sort: Featured",
      sortLow: "Price: Low to High",
      sortHigh: "Price: High to Low",
      sortStock: "Highest Available Stock",
      emptyTitle: "No marketplace lots match your current filters",
      emptySubtitle:
        "Try clearing your search term or switching back to all divisions.",
      resetFilters: "Reset Filters",
      addToBasket: "Add to Basket",
      breakdown: "Breakdown",
      belowRetail: "% below retail",
      available: "available",
      allHarvests: "All Harvests",
      harvestSectionTag: "Part 1 · Direct From Farms Across Bangladesh",
      harvestSectionTitle: "Farmer Harvests: Produce, Grains & Orchard Lots",
      harvestSectionSub:
        "Fresh seasonal vegetables, aromatic rice, and orchard fruit sourced directly from farmers across all 8 divisions with digital scale verification.",
      inputsBandTag: "Part 2 · Everything Farmers Need to Grow Crops",
      inputsBandTitle: "Farm Inputs, Crop Protection & Agricultural Solutions",
      inputsBandSub:
        "Dedicated, verified supply sections for certified seeds, pesticides & bio-protection, fertilizers, and field equipment nationwide.",
      advisoryBannerBtn: "Open Acreage Dosing & Offset Planner",
      seedsTitle: "Seeds & Planting Material",
      seedsSub:
        "Germination-tested hybrid maize, BRRI foundation paddy, and winter vegetable nursery seed kits.",
      pesticidesTitle: "Pesticides & Crop Protection",
      pesticidesSub:
        "Zero-residue pheromone traps, neem Azadirachtin bio-pesticides, and late-blight fungicides.",
      fertilizersTitle: "Fertilizers & Soil Nutrition",
      fertilizersSub:
        "Lab-tested vermicompost, chelated boron + zinc micronutrients, and balanced humic NPK granules.",
      equipmentTitle: "Farming Equipment & Irrigation",
      equipmentSub:
        "Gravity micro-drip irrigation kits, 16L battery knapsack sprayers, and 100 kg digital scales with harvest crates.",
      jumpHarvests: "Harvests",
      jumpSeeds: "Seeds",
      jumpPesticides: "Pesticides",
      jumpFertilizers: "Fertilizers",
      jumpEquipment: "Equipment",
      jumpSell: "Rates & Sell",
    },
    ratesAndSell: {
      ratesTitle: "Transparent Price Index",
      ratesSub:
        "Daily benchmark comparison in BDT across farm-gate payouts, wholesale dispatch, and urban retail.",
      demandTitle: "Open Buyer Requests",
      demandSub:
        "Active purchase demand from retailers and consumer groups across Bangladesh so farmers can respond directly.",
      tabRates: "Price Index",
      tabDemand: "Buyer Demand",
      colCommodity: "Commodity",
      colFarmGate: "Farm-Gate",
      colWholesale: "Wholesale",
      colRetail: "Retail",
      colSupply: "Supply",
      offerHarvest: "Offer Harvest Lot",
      sellTitle: "List a Harvest or Input Lot",
      sellSub:
        "Onboard farm-gate produce or certified input lots from any division directly into the national Bangladesh catalog.",
      lotTitleLabel: "Produce or Input Title",
      lotTitlePlaceholder: "e.g. Brinjal (40 kg basket)",
      categoryLabel: "Category",
      roleLabel: "Seller Role",
      divisionLabel: "Division",
      sellerNameLabel: "Farm or Supplier Name",
      sellerNamePlaceholder: "e.g. Padma Krishi Farm",
      upazilaLabel: "Upazila / District",
      unitLabel: "Unit",
      priceLabel: "Farm-Gate (BDT)",
      stockLabel: "Stock Qty",
      publishBtn: "Publish Lot to Marketplace",
    },
    valueProp: {
      title: "Who Pays, How Much, and Why It Works",
      subtitle:
        "A clear commercial model built for Bangladesh to retain farmers and buyers on the platform instead of losing transactions offline.",
      ctaAdvisory: "Crop Advisory & Hubs",
      ctaPilot: "Pilot & Unit Economics",
      p1Tag: "01. Who Pays",
      p1Title: "Buyers & Verified Input Suppliers",
      p1Body:
        "Retailers and bulk buyers pay transparent per-lot logistics plus the tiered transaction fee; input suppliers pay a 4% commission on verified seed and bio-fertilizer dispatches.",
      p2Tag: "02. How Much They Pay",
      p2Title: "3.5%–5.0% Tiered Commission",
      p2Body:
        "Replaces unsustainable flat ৳40 fees with 5.0% on small lots, 4.5% on mid-size retail lots, and 3.5% on bulk wholesale orders, plus explicit per-lot van transport.",
      p3Tag: "03. Economic Value Received",
      p3Title: "+11%–16% Net Farmer Earnings",
      p3Body:
        "Farmers avoid 12% aratdar commissions, weight cuts, and 4-day payment delays via instant bKash upon pickup; buyers get Grade A inspected lots below urban wholesale rates.",
    },
    modal: {
      connectDirectly: "Connect Directly",
      viewBreakdown: "View Pricing Breakdown",
      inquiryTitle: "Direct Seller Inquiry",
      inquiryDesc:
        "Ask about harvest readiness, custom bulk pickup, or repeat supply terms while keeping your order protected on SHOSHYO.",
      sendInquiry: "Send Direct Connection Request",
      breakdownTitle: "Transparent Unit Breakdown",
      farmGatePayout: "Direct Farm-Gate / Supplier Payout (100% to Seller)",
      tieredCommission: "SHOSHYO Tiered Commission",
      logisticsFee: "Per-Lot Pickup & Crate Logistics",
      yourPrice: "Your Price",
      urbanRetail: "Conventional Urban Retail Benchmark",
      qaBanner:
        "bKash payment upon pickup · Digital scale weight check and grade inspection verified at dispatch before settlement.",
      volumeTiers: "Volume Pricing Tiers",
      qty: "Qty",
      inStock: "in stock",
      addToBasket: "Add to Basket",
      savesPrefix: "Saves",
      savesSuffix: "vs. urban retail benchmark",
    },
    basket: {
      title: "Direct Order & Settlement",
      unitsSelected: "units selected · bKash Pickup & QA Enabled",
      emptyTitle: "Your basket is empty",
      emptySub:
        "Select produce or farming inputs, or reload a past verified order below to avoid re-entering details.",
      savedTitle: "Saved Ledger & Repeat-Order Management",
      savedSub:
        "On-platform records preserve grade guarantees and enable 1-click repeat dispatch.",
      repeatBtn: "Repeat This Order",
      logisticsLabel: "Collection & Logistics Responsibility",
      farmGateShare: "Producer Farm-Gate Payout",
      commissionShare: "SHOSHYO Tiered Commission (3.5%–5%)",
      logisticsShare: "Per-Lot Collection & Freight",
      totalPayable: "Total Payable (BDT)",
      checkoutTitle: "bKash Pickup & QA Verification",
      buyingAs: "Buying As",
      settlement: "Settlement",
      fullName: "Full Name or Storefront",
      mobile: "bKash-Linked Mobile Number",
      address: "Delivery Upazila & Address",
      qaCheck:
        "Require digital scale quantity check & Grade A visual inspection before releasing bKash payment at pickup.",
      confirmBtn: "Confirm bKash Pickup Order",
      returnBtn: "Return to Marketplace",
    },
    advisory: {
      back: "Back to Marketplace",
      title: "Crop Advisory, Input Bundles & Upazila Hubs",
      subtitle:
        "Data-backed seasonal planting guidance, exact seed and organic input dosing by acreage, and physical SHOSHYO Centers across Bangladesh for scale verification and bKash settlement.",
      plannerTag: "Agronomic Input & Yield Planner",
      plotSize: "Cultivated Plot Size",
      seedRequired: "Seed Required",
      vermicompost: "Vermicompost",
      pheromone: "Pheromone Traps",
      estHarvest: "Est. Harvest Value",
      bundleTitle: "Verified Input Bundle & Harvest Offset",
      bundleDesc:
        "Order certified seeds, bio-fertilizer, and zero-residue pest traps together. Registered pilot farmers can defer part of input cost until bKash harvest pickup.",
      offsetLabel: "Deferred to Harvest Settlement",
      totalInputCost: "Total Recommended Input Cost",
      upfrontDue: "Upfront bKash / Cash Due",
      offsetDue: "Offset at Harvest Pickup (0% informal interest)",
      orderBundleBtn: "Add Recommended Input Bundle to Basket",
      hubsTitle: "SHOSHYO Upazila Collection & Input Centers",
      hubsSub:
        "Localized physical touchpoints equipped with digital scales, grade inspection, bKash agent desks, and verified input stock.",
    },
    pilot: {
      back: "Back to Marketplace",
      title: "Nationwide Operations, Unit Economics & Rollout",
      subtitle:
        "Live operational workspace testing SHOSHYO's transition into a commercially viable national agricultural exchange across all 8 divisions of Bangladesh.",
      trackerTitle: "National Supply & Rollout Tracker",
      trackerSub:
        "Multi-corridor onboarding across all 8 divisions of Bangladesh connecting regional crop clusters with recurring wholesale buyers.",
      roadmapTitle: "5-Phase Implementation Roadmap",
      calcTitle: "Tiered Commission & Break-Even Calculator",
      calcSub:
        "Compare the legacy flat ৳40/৳2,000 (2%) commission against a tiered 3.5%–5% structure and optional 4% input-supplier revenue in BDT.",
      logisticsTitle: "Logistics & Per-Lot Cost Model",
      logisticsSub:
        "Defines pickup responsibility, haulage band, and exact per-lot freight cost in BDT.",
      compTitle: "Farmer Net Earnings Comparison",
      compSub:
        "Direct net payout comparison against Fashol, Sadai, and traditional local aratdar brokers.",
      researchTitle: "Primary Market Demand Validation",
      researchSub:
        "Field interviews conducted with 18 agricultural producers and 10 retailers across major farming corridors and urban markets in Bangladesh.",
      txTitle: "Executed Transactions (bKash + QA Verified)",
      txSub:
        "Documented real-world lots tracking gross transaction value, tiered commission earned, logistics expense, and feedback.",
    },
    footer: {
      copyright: "© 2026 SHOSHYO · Bangladesh · MIT License",
    },
  },
  bn: {
    brand: "শস্য",
    nav: {
      marketplace: "বাজার",
      inputs: "কৃষি সামগ্রী",
      prices: "বাজার দর",
      advisory: "পরামর্শ ও কেন্দ্র",
      sell: "পণ্য তুলুন",
      pilot: "কার্যক্রম ও হিসাব",
      basket: "ব্যাগ",
    },
    hero: {
      kicker: "বাংলাদেশের কৃষক ও ক্রেতার সরাসরি বাজার",
      title: "খামারের বীজ-সার থেকে টাটকা সবজি, সবই সরাসরি ও ন্যায্য দামে।",
      subtitle:
        "শস্য দেশের কৃষক, কৃষি ডিলার, পাইকার ও ক্রেতাকে এক জায়গায় এনে দিচ্ছে। ডিজিটাল পাল্লায় সঠিক ওজন, পিকআপের সময় সাথে সাথে বিকাশে টাকা, আর আড়তের ঝামেলা ছাড়াই মাত্র ৩.৫%–৫% নির্ধারিত কমিশন।",
      ctaPrimary: "বাজার দেখুন",
      ctaSecondary: "ফসল বিক্রি করুন",
      ctaPilot: "কার্যক্রম ও হিসাব",
      stat1Label: "বাংলাদেশের ৮ বিভাগে সরাসরি সংযোগ",
      stat2Label: "নির্ধারিত কমিশন (আড়তের ১২% কাটার বদলে)",
      stat3Value: "পিকআপে বিকাশ",
      stat3Label: "ওজন ও এ-গ্রেড দেখে সাথে সাথে টাকা",
      stat4Suffix: "টি লেনদেন সম্পন্ন",
      stat4Label: "যাচাইকৃত দেশব্যাপী লেনদেন",
    },
    marketplace: {
      title: "সরাসরি ফসল ও কৃষি সামগ্রীর বাজার",
      subtitle:
        "এক জায়গা থেকেই কৃষকের উৎপাদিত তাজা ফসল এবং চাষাবাদের জন্য প্রয়োজনীয় বীজ, বালাইনাশক, সার ও যন্ত্রপাতি দেখুন ও অর্ডার করুন।",
      pilotFilterActive: "সারা বাংলাদেশ (৮ বিভাগ)",
      pilotFilterIdle: "বিভাগ অনুযায়ী দেখুন",
      dirAll: "সব পণ্য",
      dirProduce: "কৃষকের ফসল",
      dirInputs: "কৃষি উপকরণ ও যন্ত্র",
      searchPlaceholder: "সবজি, বীজ, বালাইনাশক, যন্ত্র বা জেলা খুঁজুন",
      allCategories: "সব ধরন",
      allSellers: "সব বিক্রেতা",
      farmers: "কৃষক",
      suppliers: "ডিলার ও সরবরাহকারী",
      coops: "পাইকারি ও খুচরা সমবায়",
      sortFeatured: "সাজান: নির্বাচিত",
      sortLow: "দাম: কম থেকে বেশি",
      sortHigh: "দাম: বেশি থেকে কম",
      sortStock: "বেশি মজুদ আছে এমন",
      emptyTitle: "এই ফিল্টারে কোনো ফসল বা পণ্য পাওয়া যায়নি",
      emptySubtitle:
        "অনুসন্ধান মুছে বা সব বিভাগ চালু করে আবার দেখুন।",
      resetFilters: "ফিল্টার মুছুন",
      addToBasket: "ব্যাগে নিন",
      breakdown: "দামের হিসাব",
      belowRetail: "% বাজারের চেয়ে কম",
      available: "মজুদ আছে",
      allHarvests: "সব ফসল",
      harvestSectionTag: "অংশ ১ · সরাসরি বাংলাদেশের খামার থেকে",
      harvestSectionTitle: "কৃষকের বিক্রয়যোগ্য ফসল: সবজি, চাল ও আম",
      harvestSectionSub:
        "দেশের ৮ বিভাগের খামার থেকে ডিজিটাল পাল্লায় মেপে সরাসরি আসা টাটকা সবজি, সুগন্ধি চাল ও মৌসুমি ফল।",
      inputsBandTag: "অংশ ২ · ফসল উৎপাদনের পূর্ণাঙ্গ সমাধান",
      inputsBandTitle: "কৃষকের প্রয়োজনীয় উপকরণ: বীজ, বালাইনাশক, সার ও যন্ত্রপাতি",
      inputsBandSub:
        "ভালো ফলনের জন্য মানসম্মত বীজ, রোগ-পোকা দমন, মাটির পুষ্টি ও আধুনিক কৃষি যন্ত্রপাতি সারাদেশের কৃষকদের জন্য আলাদা বিভাগে সাজানো হয়েছে।",
      advisoryBannerBtn: "জমি অনুযায়ী বীজ-সারের হিসাব ও ফসল-ঋণ দেখুন",
      seedsTitle: "বীজ ও চারা",
      seedsSub:
        "গজানোর হার পরীক্ষিত হাইব্রিড ভুট্টা, ব্রি ধান-৫০ ও মৌসুমি সবজির প্রত্যয়িত বীজ।",
      pesticidesTitle: "বালাইনাশক ও ফসল সুরক্ষা",
      pesticidesSub:
        "বিষমুক্ত ফেরোমন ফাঁদ, খাঁটি নিম জৈব কীটনাশক ও আলু-টমেটোর ধসা রোধক ছত্রাকনাশক।",
      fertilizersTitle: "সার ও মাটির পুষ্টি",
      fertilizersSub:
        "ল্যাব পরীক্ষিত কেঁচো সার, বোরন-জিংক অনুখাদ্য ও সুষম এনপিকে দানা সার।",
      equipmentTitle: "কৃষি যন্ত্রপাতি ও সেচ সরঞ্জাম",
      equipmentSub:
        "কম খরচে ড্রিপ সেচ সেট, ১৬ লিটার ব্যাটারি স্প্রে মেশিন এবং ডিজিটাল পাল্লা ও ক্রেট।",
      jumpHarvests: "কৃষকের ফসল",
      jumpSeeds: "বীজ",
      jumpPesticides: "বালাইনাশক",
      jumpFertilizers: "সার",
      jumpEquipment: "যন্ত্রপাতি",
      jumpSell: "বাজার দর ও লট তুলুন",
    },
    ratesAndSell: {
      ratesTitle: "আজকের বাজার দর",
      ratesSub:
        "খামারের দর, পাইকারি ও শহরের খুচরা বাজারদরের প্রতিদিনের হিসাব (৳)।",
      demandTitle: "ক্রেতাদের সরাসরি চাহিদা",
      demandSub:
        "সারাদেশের দোকানদার ও পাইকারি ক্রেতারা এখনই কী খুঁজছেন দেখুন, কৃষকরা সরাসরি লট দিতে পারবেন।",
      tabRates: "বাজার দর",
      tabDemand: "ক্রেতার চাহিদা",
      colCommodity: "পণ্য",
      colFarmGate: "খামার দর",
      colWholesale: "পাইকারি",
      colRetail: "খুচরা",
      colSupply: "সরবরাহ",
      offerHarvest: "ফসল দিন",
      sellTitle: "আপনার ফসল বা পণ্য তুলুন",
      sellSub:
        "দেশের যেকোনো বিভাগ থেকে সারাদেশের ক্রেতাদের জন্য সরাসরি খামারের লট তালিকাভুক্ত করুন।",
      lotTitleLabel: "ফসল বা পণ্যের নাম",
      lotTitlePlaceholder: "যেমন: গোল বেগুন (৪০ কেজি ঝুড়ি)",
      categoryLabel: "ধরন",
      roleLabel: "বিক্রেতা",
      divisionLabel: "বিভাগ",
      sellerNameLabel: "খামার বা প্রতিষ্ঠানের নাম",
      sellerNamePlaceholder: "যেমন: পদ্মা কৃষি খামার",
      upazilaLabel: "উপজেলা / জেলা",
      unitLabel: "একক",
      priceLabel: "খামার দর (৳)",
      stockLabel: "পরিমাণ",
      publishBtn: "মার্কেটপ্লেসে প্রকাশ করুন",
    },
    valueProp: {
      title: "কে টাকা দেয়, কত নেয় এবং কেন কৃষক-ক্রেতা লাভবান হন",
      subtitle:
        "মধ্যস্বত্বভোগীর বাড়তি খরচ কমিয়ে কৃষক ও ক্রেতা উভয়কে প্ল্যাটফর্মে ধরে রাখার সহজ হিসাব।",
      ctaAdvisory: "চাষ পরামর্শ ও কেন্দ্র",
      ctaPilot: "পাইলট ও হিসাব",
      p1Tag: "০১. কে পরিশোধ করে",
      p1Title: "ক্রেতা ও যাচাইকৃত কৃষি ডিলার",
      p1Body:
        "পাইকারি ও খুচরা ক্রেতারা পরিবহন খরচ ও কমিশন দেন; আর বীজ ও সারের অর্ডারে যাচাইকৃত ডিলাররা ৪% কমিশন দেন।",
      p2Tag: "০২. কত কমিশন নেওয়া হয়",
      p2Title: "৩.৫%–৫.০% নির্ধারিত কমিশন",
      p2Body:
        "পুরোনো ৳৪০ ফির বদলে ছোট লটে ৫%, মাঝারি লটে ৪.৫% এবং বড় পাইকারি অর্ডারে ৩.৫% কমিশন, সাথে স্পষ্ট গাড়ি ভাড়া।",
      p3Tag: "০৩. কৃষকের কী লাভ",
      p3Title: "+১১%–১৬% বেশি আয় হাতে থাকে",
      p3Body:
        "আড়তের ১২% কমিশন, ঢলতা ওজন কাটা ও ৪ দিন বাকি রাখার ভোগান্তি নেই। পিকআপেই বিকাশে টাকা, আর ক্রেতা পান বাছাই করা এ-গ্রেড ফসল।",
    },
    modal: {
      connectDirectly: "সরাসরি কথা বলুন",
      viewBreakdown: "দামের হিসাব দেখুন",
      inquiryTitle: "বিক্রেতাকে সরাসরি বার্তা",
      inquiryDesc:
        "ফসল তোলার সময়, গাড়ি পিকআপ বা নিয়মিত অর্ডার নিয়ে বিক্রেতার সাথে সরাসরি কথা বলুন।",
      sendInquiry: "বার্তা পাঠান",
      breakdownTitle: "প্রতি এককের স্বচ্ছ হিসাব",
      farmGatePayout: "কৃষক / সরবরাহকারী পুরো প্রাপ্য (১০০%)",
      tieredCommission: "শস্য কমিশন",
      logisticsFee: "পিকআপ ও ঝুড়ি/বস্তা পরিবহন",
      yourPrice: "আপনার মোট দাম",
      urbanRetail: "শহরের খুচরা বাজারদর",
      qaBanner:
        "পিকআপে বিকাশ পেমেন্ট · গাড়িতে তোলার আগে ডিজিটাল পাল্লায় ওজন ও এ-গ্রেড মান যাচাই করা হয়।",
      volumeTiers: "বেশি পরিমাণে ছাড়",
      qty: "পরিমাণ",
      inStock: "মজুদ",
      addToBasket: "ব্যাগে যোগ করুন",
      savesPrefix: "সাশ্রয়",
      savesSuffix: "খুচরা বাজারের তুলনায়",
    },
    basket: {
      title: "আপনার অর্ডার ও পেমেন্ট",
      unitsSelected: "টি আইটেম · ওজন যাচাই ও বিকাশ সুবিধা চালু",
      emptyTitle: "আপনার ব্যাগ এখন খালি",
      emptySub:
        "উপরে থেকে তাজা সবজি বা কৃষি সামগ্রী বেছে নিন, অথবা নিচের আগের অর্ডার থেকে এক ক্লিকে আবার অর্ডার দিন।",
      savedTitle: "আগের অর্ডার ও নিয়মিত কেনাকাটা",
      savedSub:
        "প্ল্যাটফর্মের মাধ্যমে নিয়মিত অর্ডার করলে একই মানের নিশ্চয়তা ও হিসাব সংরক্ষিত থাকে।",
      repeatBtn: "আবার অর্ডার দিন",
      logisticsLabel: "সংগ্রহ ও পরিবহন ব্যবস্থা",
      farmGateShare: "কৃষক / বিক্রেতার পাওনা",
      commissionShare: "শস্য কমিশন (৩.৫%–৫%)",
      logisticsShare: "পিকআপ ও গাড়ি ভাড়া",
      totalPayable: "মোট বিল (৳)",
      checkoutTitle: "বিকাশ পিকআপ ও মান যাচাই",
      buyingAs: "ক্রেতার পরিচয়",
      settlement: "পেমেন্টের ধরন",
      fullName: "আপনার নাম বা দোকানের নাম",
      mobile: "বিকাশ নম্বর",
      address: "উপজেলা ও ডেলিভারি ঠিকানা",
      qaCheck:
        "বিকাশে টাকা ছাড়ার আগে ডিজিটাল পাল্লায় ওজন ও এ-গ্রেড মান পরীক্ষা নিশ্চিত করুন।",
      confirmBtn: "বিকাশ পিকআপ অর্ডার নিশ্চিত করুন",
      returnBtn: "বাজারে ফিরে যান",
    },
    advisory: {
      back: "বাজারে ফিরে যান",
      title: "ফসল অনুযায়ী সার-বীজ পরামর্শ ও শস্য কেন্দ্র",
      subtitle:
        "জমির মাপ অনুযায়ী সঠিক বীজ ও জৈব সারের হিসাব এবং ওজন-বিকাশ সেটেলমেন্টের জন্য আমাদের উপজেলা কেন্দ্রসমূহ।",
      plannerTag: "জমি ও ফসল পরিকল্পনা",
      plotSize: "জমির পরিমাণ",
      seedRequired: "প্রয়োজনীয় বীজ",
      vermicompost: "কেঁচো সার",
      pheromone: "ফেরোমন ফাঁদ",
      estHarvest: "আনুমানিক ফসলের দাম",
      bundleTitle: "যাচাইকৃত বীজ-সার প্যাকেজ ও ফসল তোলার পর পরিশোধ",
      bundleDesc:
        "প্রত্যয়িত বীজ, কেঁচো সার ও ফেরোমন ফাঁদ একসাথে অর্ডার করুন। নিবন্ধিত কৃষকরা ফসল বিক্রির সময় কিছু অংশ সমন্বয় করতে পারবেন।",
      offsetLabel: "ফসল বিক্রির সময় পরিশোধযোগ্য অংশ",
      totalInputCost: "মোট উপকরণ খরচ",
      upfrontDue: "এখন অগ্রিম পরিশোধ (বিকাশ / নগদ)",
      offsetDue: "ফসল পিকআপে সমন্বয় (বিনা সুদে)",
      orderBundleBtn: "এই প্যাকেজটি ব্যাগে যোগ করুন",
      hubsTitle: "শস্য আঞ্চলিক সংগ্রহ ও উপকরণ কেন্দ্র",
      hubsSub:
        "ডিজিটাল পাল্লা, মান যাচাই, বিকাশ এজেন্ট ডেস্ক ও বীজ-সার সুবিধাসহ সারাদেশের কেন্দ্রসমূহ।",
    },
    pilot: {
      back: "বাজারে ফিরে যান",
      title: "দেশব্যাপী কার্যক্রম, ইউনিট ইকোনমিক্স ও হিসাব",
      subtitle:
        "বাংলাদেশের ৮ বিভাগে শস্যকে একটি লাভজনক ও টেকসই জাতীয় কৃষি বাজার হিসেবে গড়ে তোলার বাস্তব হিসাব ও তথ্য।",
      trackerTitle: "দেশব্যাপী সরবরাহ ও কেন্দ্রের অগ্রগতি",
      trackerSub:
        "দেশের ৮ বিভাগের আঞ্চলিক ফসল ক্লাস্টার এবং নিয়মিত পাইকারি ক্রেতাদের সরাসরি সংযুক্ত করার অগ্রগতি।",
      roadmapTitle: "৫ ধাপের বাস্তবায়ন পরিকল্পনা",
      calcTitle: "কমিশন ও ব্রেক-ইভেন হিসাব (Break-even)",
      calcSub:
        "পুরোনো ৳৪০ (২%) ফির সাথে ৩.৫%–৫% নির্ধারিত কমিশন ও ৪% ডিলার কমিশনের তুলনা দেখুন।",
      logisticsTitle: "পরিবহন ও প্রতি লটের ভাড়া মডেল",
      logisticsSub:
        "কে পিকআপ করবে এবং দূরত্ব ও ওজন অনুযায়ী লট প্রতি গাড়ি ভাড়া কত পড়বে।",
      compTitle: "কৃষকের নিট আয়ের তুলনা (বনাম ফসল, সদাই ও আড়তদার)",
      compSub:
        "স্থানীয় আড়ত, ফসল এবং সদাইয়ের সাথে শস্যের সরাসরি নিট কৃষক আয়ের পার্থক্য।",
      researchTitle: "মাঠ পর্যায়ের চাহিদা জরিপ",
      researchSub:
        "দেশের প্রধান কৃষি অঞ্চল ও শহরের ১৮ জন কৃষক এবং ১০ জন দোকানদারের সাথে সরাসরি কথা বলে পাওয়া তথ্য।",
      txTitle: "সম্পন্ন লেনদেন (বিকাশ ও মান যাচাইকৃত)",
      txSub:
        "বিক্রির মোট মূল্য, কমিশন আয়, গাড়ি ভাড়া ও অংশীজনদের বাস্তব মতামত।",
    },
    footer: {
      copyright: "© ২০২৬ শস্য · বাংলাদেশ · MIT লাইসেন্স",
    },
  },
} as const;

export const ADVISORY_GUIDE_BN: Record<
  string,
  {
    shortName: string;
    cropName: string;
    seasonWindow: string;
    soilType: string;
    irrigationSchedule: string;
    gradeATarget: string;
    advisoryNotes: string[];
  }
> = {
  "adv-tomato": {
    shortName: "টমেটো",
    cropName: "টমেটো",
    seasonWindow: "রবি মৌসুম (অক্টোবর – মার্চ)",
    soilType: "পানি জমে না এমন বেলে-দোআঁশ মাটি",
    irrigationSchedule:
      "ফুল আসার সময় ৪–৫ দিন পরপর হালকা সেচ দিন; ফল শক্ত রাখতে তোলার ৫ দিন আগে সেচ বন্ধ করুন।",
    gradeATarget: "সমান ৬০–৯০ গ্রাম, ফাটলমুক্ত ও বোঁটাসহ টাটকা",
    advisoryNotes: [
      "চারা রোপণের ২০ দিন পর একর প্রতি ১০টি ফেরোমন ফাঁদ দিলে ফল ছিদ্রকারী পোকা ৩%-এর নিচে থাকে।",
      "জমি তৈরিতে অর্ধেক ও প্রথম ফুল আসার সময় বাকি অর্ধেক কেঁচো সার দিন।",
      "আঞ্চলিক শস্য ভ্যান পিকআপের জন্য সকাল ৯টার আগে হালকা গোলাপি অবস্থায় তুলুন।",
    ],
  },
  "adv-rice": {
    shortName: "সোনালী চাল",
    cropName: "সুগন্ধি সোনালী চাল (ব্রি-৫০)",
    seasonWindow: "আমন / বোরো",
    soilType: "পলি এঁটেল দোআঁশ মাটি",
    irrigationSchedule:
      "দুধ-দানা আসা পর্যন্ত ৩–৫ সেমি পানি রাখুন; ধান কাটার ১২ দিন আগে পানি সরিয়ে দিন।",
    gradeATarget: "আর্দ্রতা ≤ ১২.৮%, অটুট চাল > ৯২%",
    advisoryNotes: [
      "গজানো পরীক্ষা পাস (>৯০%) বীজ ব্যবহার করুন এবং বীজতলায় দেওয়ার আগে ২৪ ঘণ্টা ভিজিয়ে রাখুন।",
      "২৫ কেজির চটের বস্তায় ভরার আগে নিকটস্থ শস্য ধান-চাল কেন্দ্রে আর্দ্রতা মেপে নিন।",
    ],
  },
  "adv-maize": {
    shortName: "হাইব্রিড ভুট্টা",
    cropName: "হাইব্রিড ভুট্টা",
    seasonWindow: "রবি ও খরিফ-১",
    soilType: "উর্বর পলি দোআঁশ মাটি",
    irrigationSchedule:
      "হাঁটু সমান উচ্চতা, মোচা আসা এবং দানা বাঁধার সময় অবশ্যই সেচ দিন।",
    gradeATarget: "পরিষ্কার দানা, আর্দ্রতা ≤ ১৩.৫%",
    advisoryNotes: [
      "বড় মোচার জন্য সারি থেকে সারি ৬০ সেমি × ২০ সেমি ফাঁকা রাখুন।",
      "আর্মিওয়ার্ম পোকা ঠেকাতে শুরু থেকেই ফেরোমন ফাঁদ বসান।",
    ],
  },
  "adv-mango": {
    shortName: "হিমসাগর আম",
    cropName: "বাগানের হিমসাগর আম",
    seasonWindow: "গ্রীষ্ম (মে – জুন)",
    soilType: "গভীর দোআঁশ মাটি",
    irrigationSchedule:
      "গুটি ও মার্বেল আকারে দুইবার সেচ দিলে অকালে আম ঝরে পড়া কমে।",
    gradeATarget: "কার্বাইডমুক্ত গাছে পাকা, ≥ ২২০ গ্রাম/আম, কষের দাগমুক্ত",
    advisoryNotes: [
      "মাছি পোকা ঠেকাতে আম পাড়ার ৪৫ দিন আগে ফেরোমন ফাঁদ ঝুলিয়ে দিন।",
      "প্লাস্টিক বস্তার বদলে পাতা বিছানো ১০ কেজির কাঠের ক্রেটে আম পাঠান।",
    ],
  },
};

export const HUB_BN: Record<
  string,
  { name: string; upazila: string; district: string; address: string; operatingHours: string; services: string[] }
> = {
  "hub-dhaka-munshiganj": {
    name: "মুন্সিগঞ্জ ও ঢাকা কেন্দ্রীয় সংগ্রহ হাব",
    upazila: "মুন্সিগঞ্জ সদর",
    district: "মুন্সিগঞ্জ",
    address: "মুক্তারপুর কৃষি-ডিসপ্যাচ রোড, মুন্সিগঞ্জ",
    operatingHours: "শনি–বৃহস্পতি · সকাল ৬:০০ – সন্ধ্যা ৭:০০",
    services: [
      "৫০০ কেজি ডিজিটাল পাল্লা ও এ-গ্রেড মান যাচাই",
      "পিকআপের সাথে সাথে বিকাশ পেমেন্ট ডেস্ক",
      "জাতীয় বীজ ও কৃষি যন্ত্রপাতি সংগ্রহ কাউন্টার",
    ],
  },
  "hub-jashore-khulna": {
    name: "যশোর সাতমাইল সংগ্রহ কেন্দ্র",
    upazila: "যশোর সদর",
    district: "যশোর",
    address: "সাতমাইল–বারিনগর কৃষি করিডোর, যশোর",
    operatingHours: "প্রতিদিন · ভোর ৫:৩০ – বিকাল ৪:০০",
    services: [
      "বাঁশের হাওয়া-চলাচল ঝুড়ি বিনিময়",
      "পাঠানোর আগে শিম, পটল ও আলু গ্রেডিং",
      "ড্রিপ সেচ ও জৈব সুরক্ষা উপকরণ মজুদ",
    ],
  },
  "hub-cumilla-ctg": {
    name: "কুমিল্লা দক্ষিণ-পূর্ব করিডোর হাব",
    upazila: "চান্দিনা",
    district: "কুমিল্লা",
    address: "চান্দিনা হাইওয়ে সবজি শেড, কুমিল্লা",
    operatingHours: "শনি–বৃহস্পতি · সকাল ৬:০০ – সন্ধ্যা ৬:০০",
    services: [
      "টমেটো ও শীতকালীন সবজি ক্রেট ডিসপ্যাচ",
      "ছত্রাকনাশক ও মাটির পুষ্টি বিতরণ ডেস্ক",
      "ঢাকা–চট্টগ্রাম মহাসড়ক ট্রাক লোডিং সুবিধা",
    ],
  },
  "hub-bogura-rajshahi": {
    name: "বগুড়া ও রাজশাহী উত্তর-পশ্চিম হাব",
    upazila: "শিবগঞ্জ",
    district: "বগুড়া",
    address: "মোকামতলা–চারমাথা কৃষি পয়েন্ট, বগুড়া",
    operatingHours: "শনি–বৃহস্পতি · সকাল ৬:০০ – সন্ধ্যা ৭:০০",
    services: [
      "কাঁচা মরিচ, আম ও পটল গ্রেডিং",
      "ফেরোমন ফাঁদ ও জৈব সুরক্ষা কাউন্টার",
      "তাৎক্ষণিক বিকাশ ওজন যাচাই ডেস্ক",
    ],
  },
  "hub-sylhet-haor": {
    name: "সিলেট ও শ্রীমঙ্গল উপত্যকা কেন্দ্র",
    upazila: "শ্রীমঙ্গল",
    district: "মৌলভীবাজার",
    address: "স্টেশন রোড কৃষি-সংগ্রহ শেড, শ্রীমঙ্গল",
    operatingHours: "শনি–বৃহস্পতি · সকাল ৭:০০ – সন্ধ্যা ৬:০০",
    services: [
      "হাওরের বোরো ধান বীজ ও আর্দ্রতা পরীক্ষা",
      "লাউ, লেবু ও পাহাড়ি ফসল প্যাকিং",
      "বিকাশ এজেন্ট পেমেন্ট ও উপকরণ কাউন্টার",
    ],
  },
  "hub-rangpur-dinajpur": {
    name: "দিনাজপুর ও রংপুর ধান-আলু সংগ্রহ কেন্দ্র",
    upazila: "দিনাজপুর সদর",
    district: "দিনাজপুর",
    address: "পুলহাট মিল গেট রোড, দিনাজপুর সদর",
    operatingHours: "শনি–বৃহস্পতি · সকাল ৮:০০ – সন্ধ্যা ৬:০০",
    services: [
      "ডিজিটাল ধান আর্দ্রতা মিটার (<১৩% পরীক্ষা)",
      "২৫ কেজির চটের বস্তা সিলিং ও ডিসপ্যাচ",
      "মৌসুমি ফসল-সংযুক্ত বীজ-সার ক্রেডিট ডেস্ক",
    ],
  },
};

export const PILOT_BN_LABELS = {
  listingsOnboarded: "সারা দেশে সক্রিয় ফসল/পণ্য লট",
  target10: "৮ বিভাগ সক্রিয়",
  activeBuyers: "সক্রিয় যাচাইকৃত ক্রেতা",
  target3: "লক্ষ্য ৩+ করিডোর",
  pilotGmv: "মোট লেনদেন",
  commissionRev: "কমিশন আয়",
  logisticsCost: "গাড়ি ও পরিবহন খরচ",
  status: "অবস্থা",
  exitGate: "সাফল্যের মাপকাঠি",
  monthlyOpex: "মাসিক পরিচালনা খরচ",
  opexNote: "মাঠ কর্মী, কেন্দ্র ভাড়া, ডিজিটাল পাল্লা ও দৈনন্দিন খরচ",
  avgLotVal: "গড় লট মূল্য",
  avgLotNote: "খুচরা ক্রেট গড়ে ৳৪,৫০০–৳১২,০০০ হয়",
  tieredBtn: "নির্ধারিত হার (৩.৫%–৫.০%)",
  flatBtn: "পুরোনো ফ্ল্যাট ৳৪০ (২%)",
  includeInput: "৪% বীজ-সার ডিলার কমিশন যোগ করুন",
  commRate: "কমিশন হার",
  netRevLot: "লট প্রতি নিট আয়",
  breakEvenLots: "মাসে ব্রেক-ইভেন লট",
  lotsPerDay: "লট/দিন",
  breakEvenGmv: "ব্রেক-ইভেন মোট বিক্রি",
  transportMode: "সংগ্রহ ও পরিবহনের ধরন",
  vanPickup: "ক্ষেতের আইল থেকে শস্য ভ্যান পিকআপ",
  hubDropoff: "নিকটস্থ শস্য সংগ্রহ কেন্দ্রে কৃষকের পৌঁছে দেওয়া",
  supplierFreight: "বীজ-সার ডিলারের সাথে যৌথ গাড়ি ভাড়া",
  lotWeight: "লটের ওজন (কেজি)",
  distanceKm: "দূরত্ব (কিমি)",
  estPerLot: "প্রতি লটে আনুমানিক গাড়ি ভাড়া",
  unitFreight: "প্রতি কেজিতে পরিবহন খরচ",
  sampleLotValue: "নমুনা লটের দাম (৳):",
  colChannel: "মাধ্যম",
  colFeeStructure: "কমিশন ও কর্তনের হিসাব",
  colFarmerNet: "কৃষকের হাতে নিট টাকা",
  colShareRetained: "কৃষক পেলেন (%)",
  colSettlement: "টাকা পাওয়ার সময়",
  interviewed: "কৃষক ও দোকানদারের সাক্ষাৎকার",
  acceptFee: "পিকআপে বিকাশ পেলে ৪%–৫% ফি দিতে রাজি",
  citeWeightCut: "আড়তের ঢলতা ওজন কাটাকে বড় ক্ষতি বলেন",
  wantGraded: "বাছাই করা এ-গ্রেড ক্রেট চান দোকানদাররা",
  logInterviewTitle: "নতুন মাঠ সাক্ষাৎকার লিখুন",
  logInterviewSub: "পাইলট চলাকালীন পাওয়া কৃষক বা ক্রেতার নতুন মতামত যোগ করুন।",
  respondentName: "নাম",
  role: "পরিচয়",
  upazilaMarket: "উপজেলা / বাজার",
  directQuote: "সরাসরি বক্তব্য",
  measuredTakeaway: "মূল তথ্য",
  saveQuoteBtn: "বক্তব্য যোগ করুন",
  colLotParties: "লট ও ক্রেতা-বিক্রেতা",
  colGrossVal: "মোট দাম",
  colComm: "কমিশন",
  colLogistics: "পরিবহন",
  colQaFeedback: "মান যাচাই ও মতামত",
  recordTxTitle: "নতুন পাইলট লেনদেন লিখুন",
  recordTxSub: "বিকাশে পেমেন্ট ও ওজন যাচাই হওয়া লেনদেনের তথ্য যোগ করুন।",
  cropQty: "ফসল ও পরিমাণ",
  farmerSeller: "কৃষক / বিক্রেতা",
  buyerRetailer: "ক্রেতা / দোকান",
  grossBdt: "মোট দাম (৳)",
  logisticsBdt: "গাড়ি ভাড়া (৳)",
  feedback: "মতামত",
  logTxBtn: "লেনদেন সংরক্ষণ করুন",
};

export const PRICE_ANALYSIS_TEXT = {
  en: {
    back: "Back to Marketplace",
    title: "Bangladesh Agricultural Price Analysis & Procurement Database",
    subtitle:
      "Indicative farmgate, wholesale (পাইকারি / আড়ত), and retail price comparisons across Bangladesh, built to pinpoint where direct farmer procurement raises farmer share and reduces distribution loss.",
    disclaimer:
      "Note: Market observations reflect Dec 4–5, 2026 (Satmail–Barinagar, Jashore & Dhaka) plus DAM retail benchmarks and historical FY2024–25 BBS harvest-time farmer prices. Current crop-by-crop grower prices are never fabricated where DAM daily reports do not expose them.",
    threePricesTitle: "Three Price Tiers in Bangladesh",
    tier1Title: "1. Farmgate Price (কৃষক পর্যায়ের দাম)",
    tier1Desc:
      "What the farmer receives directly at the farm before transport, sorting, and market fees.",
    tier2Title: "2. Wholesale Price (পাইকারি / আড়ত দাম)",
    tier2Desc:
      "Price at which traders, faria, and আড়তদার transact in district and city wholesale markets.",
    tier3Title: "3. Retail Price (খুচরা বাজারদর)",
    tier3Desc:
      "Consumer price at urban markets and grocery shops, often 2× district wholesale for perishables.",
    calcTitle: "Farmer's Share & Direct Procurement Calculator",
    calcSub:
      "Measures Farmer's Share = (Farmgate / Retail) × 100 alongside Jashore–Dhaka 11-tonne truck freight (৳19,000–20,000) and spoilage loss.",
    jashoreTitle: "Jashore (Satmail–Barinagar) → Dhaka Supply Chain (4–5 Dec 2026)",
    jashoreSub:
      "November rainfall damaged winter harvests and reduced supply, pushing Dhaka retail prices up to 100–180% above Jashore wholesale.",
    dbTitle: "13-Column Procurement & Margin Database",
    dbSub:
      "Filter by crop category or priority direct-procurement crops, inspect Farmer's Share %, log new district quotes, or export CSV.",
    inventoryTitle: "Bangladesh 4-Category Crop Inventory & Reference Benchmarks",
    inventorySub:
      "Practical crop directory in English and Bangla across vegetables, cereals (with DAM milled rice rates), pulses/oilseeds/spices, and fruits/cash crops.",
    bbsTitle: "Historical Farmer Harvest-Time Prices (BBS FY2024–25)",
    bbsSub:
      "Compiled from Bangladesh National Research Foundation / BBS statistics, distinct from December 2026 short-supply retail prices.",
    sourcesTitle: "Official Data Sources & Methodology",
    sourcesSub:
      "Verified against Department of Agricultural Marketing (DAM) Grower/Wholesale/Retail databases, BBS crop classifications, and December 2026 corridor reporting.",
  },
  bn: {
    back: "বাজারে ফিরে যান",
    title: "বাংলাদেশের কৃষি পণ্যের খামার, পাইকারি ও খুচরা দরের বিশ্লেষণ",
    subtitle:
      "কৃষক ক্ষেতে কত পান, আড়তে কত বিক্রি হয় আর শহরের বাজারে ক্রেতারা কত দেন, তার পরিষ্কার হিসাব। সরাসরি সংগ্রহে কোন ফসলে কৃষকের আয় সবচেয়ে বেশি বাড়বে তা এখান থেকে বোঝা যায়।",
    disclaimer:
      "দ্রষ্টব্য: এখানে ৪–৫ ডিসেম্বর ২০২৬-এর যশোর (সাতমাইল–বারিনগর) ও ঢাকার বাজারদর, কৃষি বিপণন অধিদপ্তরের (DAM) খুচরা দর এবং ২০২৪–২৫ অর্থবছরের বিবিএস কৃষক-দর ব্যবহার করা হয়েছে। সরকারি দৈনিক প্রতিবেদনে সরাসরি কৃষক-দর না থাকলে কোনো অনুমাননির্ভর সংখ্যা বসানো হয়নি।",
    threePricesTitle: "বাংলাদেশের বাজারে দামের তিনটি ধাপ",
    tier1Title: "১. কৃষক পর্যায়ের দাম (Farmgate)",
    tier1Desc:
      "বাজারে নেওয়ার আগেই ক্ষেত বা খামার থেকে সরাসরি বিক্রি করে কৃষক যে টাকা হাতে পান।",
    tier2Title: "২. পাইকারি বা আড়তের দাম (Wholesale)",
    tier2Desc:
      "উপজেলা ও শহরের পাইকারি আড়তে ফড়িয়া ও পাইকাররা যে দরে কেনাবেচা করেন।",
    tier3Title: "৩. খুচরা বাজারদর (Retail)",
    tier3Desc:
      "শহরের কাঁচাবাজার ও মুদি দোকানে সাধারণ ক্রেতারা যে দামে কেনেন, তাজা সবজিতে যা প্রায়ই পাইকারির দ্বিগুণ হয়।",
    calcTitle: "খুচরা দামের কত ভাগ কৃষক পান (হিসাবরক্ষক)",
    calcSub:
      "কৃষকের অংশ = (খামার-দর ÷ খুচরা দাম) × ১০০। সাথে যশোর–ঢাকা ১১ টন ট্রাক ভাড়া (৳১৯,০০০–২০,০০০) ও পচন ক্ষতি দেখুন।",
    jashoreTitle: "যশোর (সাতমাইল–বারিনগর) → ঢাকা বাজারদর (৪–৫ ডিসে ২০২৬)",
    jashoreSub:
      "নভেম্বরের ভারী বৃষ্টিতে শীতের সবজির ক্ষতি হওয়ায় ঢাকার খুচরা দর যশোরের পাইকারির চেয়ে ১০০–১৮০% পর্যন্ত বেড়েছে।",
    dbTitle: "১৩-কলাম ফসলের দর ও মার্জিন ডেটাবেজ",
    dbSub:
      "৪টি প্রধান বিভাগ বা অগ্রাধিকার ফসল অনুযায়ী খুঁজুন, কৃষকের প্রাপ্য (%) দেখুন, নতুন জেলার দর লিখুন বা CSV নামিয়ে নিন।",
    inventoryTitle: "বাংলাদেশের ৪ শ্রেণির প্রধান ফসল ও সরকারি রেফারেন্স দর",
    inventorySub:
      "শাকসবজি, চাল-গম, ডাল-তৈলবীজ-মসলা এবং ফল ও অর্থকরী ফসলের বাংলা-ইংরেজি তালিকা ও ডিএএম বাজারদর।",
    bbsTitle: "ফসল তোলার সময়ের ঐতিহাসিক কৃষক দর (বিবিএস ২০২৪–২৫)",
    bbsSub:
      "বিবিএস/এনআরএফ পরিসংখ্যান অনুযায়ী আগের মৌসুমের খামার দর, যা ডিসেম্বর ২০২৬-এর ঘাটতির খুচরা দরের চেয়ে আলাদা।",
    sourcesTitle: "তথ্যসূত্র ও হিসাবের নিয়ম",
    sourcesSub:
      "কৃষি বিপণন অধিদপ্তর (DAM), বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS) এবং ডিসেম্বর ২০২৬-এর মাঠ পর্যায়ের বাজার প্রতিবেদন।",
  },
} as const;
