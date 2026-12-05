"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  Droplets,
  Sprout,
  ShieldCheck,
  FlaskConical,
  Wrench,
  Layers,
  Leaf,
} from "lucide-react";
import type { VisualKind } from "@/lib/marketplace-data";
import { useMarketplace } from "./MarketplaceProvider";

interface SafeMediaProps {
  src?: StaticImageData;
  alt: string;
  visualKind?: VisualKind;
  title?: string;
  subtitle?: string;
  priority?: boolean;
  className?: string;
}

const VISUAL_SPECS: Record<
  VisualKind,
  {
    en: { code: string; footLeft: string; footRight: string };
    bn: { code: string; footLeft: string; footRight: string };
    tintClass: string;
  }
> = {
  produce: {
    en: {
      code: "FARM HARVEST",
      footLeft: "Grade A · Scale Checked",
      footRight: "bKash Pickup",
    },
    bn: {
      code: "খামারের ফসল",
      footLeft: "এ-গ্রেড · পাল্লায় মাপা",
      footRight: "পিকআপে বিকাশ",
    },
    tintClass: "bg-[#EDF0E6]",
  },
  seeds: {
    en: {
      code: "CERTIFIED SEED",
      footLeft: "94%–95% Germination",
      footRight: "Moisture Sealed",
    },
    bn: {
      code: "প্রত্যয়িত বীজ",
      footLeft: "৯৪%–৯৫% গজানো মান",
      footRight: "সিল করা প্যাকেট",
    },
    tintClass: "bg-[#EAEBE3]",
  },
  bioprotect: {
    en: {
      code: "ZERO-RESIDUE",
      footLeft: "10 Traps · 1 Acre Plot",
      footRight: "60-Day Lure",
    },
    bn: {
      code: "বিষমুক্ত সুরক্ষা",
      footLeft: "১০টি ফাঁদ · ১ একর",
      footRight: "৬০ দিনের লিউর",
    },
    tintClass: "bg-[#E9ECE6]",
  },
  pesticide: {
    en: {
      code: "CROP SHIELD",
      footLeft: "Foliar Spray Ready",
      footRight: "DAE Registered",
    },
    bn: {
      code: "ফসল সুরক্ষা",
      footLeft: "স্প্রে করার উপযোগী",
      footRight: "অনুমোদিত মান",
    },
    tintClass: "bg-[#EAECE8]",
  },
  fertilizer: {
    en: {
      code: "SOIL NUTRITION",
      footLeft: "Balanced Nutrient",
      footRight: "Lab Tested",
    },
    bn: {
      code: "মাটির পুষ্টি",
      footLeft: "সুষম জৈব ও খনিজ",
      footRight: "ল্যাব পরীক্ষিত",
    },
    tintClass: "bg-[#ECEAE2]",
  },
  irrigation: {
    en: {
      code: "16MM · UV",
      footLeft: "0.25 Acre Coverage",
      footRight: "400m Lateral",
    },
    bn: {
      code: "১৬ মিমি · ড্রিপ সেচ",
      footLeft: "২৫ শতাংশ জমি",
      footRight: "৪০০ মি. পাইপ",
    },
    tintClass: "bg-[#E7ECEB]",
  },
  equipment: {
    en: {
      code: "FIELD HARDWARE",
      footLeft: "Farm-Gate Ready",
      footRight: "1-Year Warranty",
    },
    bn: {
      code: "কৃষি যন্ত্রপাতি",
      footLeft: "মাঠ পর্যায়ে টেকসই",
      footRight: "১ বছরের ওয়ারেন্টি",
    },
    tintClass: "bg-[#ECEAE3]",
  },
};

function renderVisualIcon(kind?: VisualKind) {
  switch (kind) {
    case "produce":
      return <Leaf className="h-5 w-5" strokeWidth={1.75} />;
    case "irrigation":
      return <Droplets className="h-5 w-5" strokeWidth={1.75} />;
    case "bioprotect":
      return <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />;
    case "pesticide":
      return <FlaskConical className="h-5 w-5" strokeWidth={1.75} />;
    case "fertilizer":
      return <Layers className="h-5 w-5" strokeWidth={1.75} />;
    case "equipment":
      return <Wrench className="h-5 w-5" strokeWidth={1.75} />;
    case "seeds":
    default:
      return <Sprout className="h-5 w-5" strokeWidth={1.75} />;
  }
}

export function SafeMedia({
  src,
  alt,
  visualKind,
  title,
  subtitle,
  priority = false,
  className = "",
}: SafeMediaProps) {
  const [hasError, setHasError] = useState(false);
  const { lang } = useMarketplace();

  if (visualKind || !src || hasError) {
    const activeKind: VisualKind = visualKind || "equipment";
    const spec = VISUAL_SPECS[activeKind];
    const copy = lang === "bn" ? spec.bn : spec.en;

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-zinc-900 ${spec.tintClass} ${className}`}
      >
        <div className="flex items-center justify-between text-xs font-medium tracking-wide text-zinc-600">
          <span className="uppercase">{subtitle || "Agri Solution"}</span>
          <span className="font-mono tabular-nums text-zinc-500">
            {copy.code}
          </span>
        </div>

        <div className="my-auto flex flex-col items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-300/80 bg-[#FAF9F6] text-[#1B4332]">
            {renderVisualIcon(visualKind)}
          </div>
          <p className="font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-zinc-900">
            {title || alt}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-300/70 pt-3 text-xs text-zinc-600">
          <span>{copy.footLeft}</span>
          <span className="font-mono tabular-nums">{copy.footRight}</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      referrerPolicy="no-referrer"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
