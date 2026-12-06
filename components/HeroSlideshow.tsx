"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Language } from "@/lib/i18n";

export interface HeroSlide {
  src: string;
  objectPosition: string;
  captionEn: string;
  captionBn: string;
  altEn: string;
  altBn: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/assets/aistudio/WF1429688_BGD_20220111_WFP_Sayed-Asif-Mahmud__DSC7634_ed1ae331.jpg",
    objectPosition: "object-[58%_22%]",
    captionEn: "Morning brinjal harvest · Northern Bangladesh",
    captionBn: "সকালে ক্ষেত থেকে তোলা দেশি বেগুন · উত্তরবঙ্গ",
    altEn:
      "Bangladeshi woman farmer holding freshly harvested green brinjals in a field with fellow growers",
    altBn:
      "বাংলাদেশি নারী কৃষক ক্ষেতে সদ্য তোলা তাজা সবুজ বেগুন হাতে দাঁড়িয়ে আছেন",
  },
  {
    src: "/assets/aistudio/8gzavk_a72e577e.jpg",
    objectPosition: "object-[65%_25%]",
    captionEn: "Aman rice seedlings ready for transplanting",
    captionBn: "রোপণের জন্য প্রস্তুত সবুজ আমন ধানের চারা",
    altEn:
      "Bangladeshi farmer carrying lush green rice seedlings on a bamboo pole across paddy fields",
    altBn:
      "বাংলাদেশি কৃষক কাঁধে বাঁশের বাঁকে সবুজ ধানের চারা বহন করছেন",
  },
  {
    src: "/assets/aistudio/mzzhgg_b408a864.jpg",
    objectPosition: "object-[70%_25%]",
    captionEn: "Freshly picked field tomatoes in woven bamboo baskets",
    captionBn: "বাঁশের ঝুড়িতে ক্ষেতের পাকা দেশি টমেটো",
    altEn:
      "Young Bangladeshi farmer carrying a woven bamboo basket of ripe red tomatoes in a trellised field",
    altBn:
      "তরুণ বাংলাদেশি কৃষক মাথায় বাঁশের ঝুড়িতে পাকা লাল টমেটো নিয়ে যাচ্ছেন",
  },
  {
    src: "/assets/aistudio/MCC-Bangladesh-gourd-farmer_ceae1479.jpg",
    objectPosition: "object-[42%_22%]",
    captionEn: "Pointed gourd cultivation & direct field sorting",
    captionBn: "ক্ষেতে দেশি পটল চাষ ও সরাসরি বাছাই",
    altEn:
      "Bangladeshi farmer holding a woven basket of fresh pointed gourds in a lush green field",
    altBn:
      "বাংলাদেশি কৃষক সবুজ ক্ষেতের মাঝে ঝুড়িভর্তি তাজা পটল নিয়ে বসে আছেন",
  },
  {
    src: "/assets/aistudio/9fvh1f_3b85fa1f.jpg",
    objectPosition: "object-[55%_28%]",
    captionEn: "Seed & soil nutrient application across irrigated plots",
    captionBn: "সেচযুক্ত জমিতে বীজ ও সার প্রয়োগ",
    altEn:
      "Bangladeshi farmer broadcasting seeds and soil inputs from a metal bowl across green crops",
    altBn:
      "বাংলাদেশি কৃষক সবুজ ফসলের মাঠে হাতে বীজ ও সার ছিটাচ্ছেন",
  },
  {
    src: "/assets/aistudio/19661338-agriculture-5961026_229ea0bc.jpg",
    objectPosition: "object-[42%_32%]",
    captionEn: "Traditional paddy transport across floodplain fields",
    captionBn: "বিস্তীর্ণ ধানক্ষেত জুড়ে কাটা ধান পরিবহন",
    altEn:
      "Bangladeshi farmer driving a water buffalo cart piled with harvested paddy across rice fields",
    altBn:
      "বাংলাদেশি কৃষক সবুজ ধানক্ষেতের ভেতর দিয়ে মহিষের গাড়িতে কাটা ধান নিয়ে যাচ্ছেন",
  },
  {
    src: "/assets/aistudio/f399gz_b42f6e40.jpg",
    objectPosition: "object-[55%_25%]",
    captionEn: "Golden paddy bundles carried straight from the field",
    captionBn: "মাঠ থেকে সরাসরি নিয়ে আসা সোনালি ধানের আঁটি",
    altEn:
      "Two Bangladeshi farmers walking along an earthen bund carrying harvested rice sheaves on bamboo poles",
    altBn:
      "দুইজন বাংলাদেশি কৃষক আইল দিয়ে কাঁধে ধানের আঁটি বহন করে আনছেন",
  },
];

const SLIDE_INTERVAL_MS = 5500;

export function HeroSlideshow({
  lang,
  children,
}: {
  lang: Language;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goToNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const slideNumber = String(activeIndex + 1).padStart(2, "0");
  const slideTotal = String(totalSlides).padStart(2, "0");

  return (
    <section
      aria-label={
        lang === "bn"
          ? "বাংলাদেশের কৃষি চিত্র ও বাজার পরিচিতি"
          : "Bangladeshi farming showcase and marketplace overview"
      }
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#0F241B]"
    >
      {/* Background Photography Slideshow */}
      <div className="pointer-events-none absolute inset-0 select-none">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={slide.src}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.04,
              }}
              transition={{
                opacity: { duration: prefersReducedMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: prefersReducedMotion ? 0 : 6.5, ease: "easeOut" },
              }}
              aria-hidden={!isActive}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={slide.src}
                alt={lang === "bn" ? slide.altBn : slide.altEn}
                fill
                priority={index === 0}
                referrerPolicy="no-referrer"
                sizes="100vw"
                className={`object-cover ${slide.objectPosition}`}
              />
            </motion.div>
          );
        })}

        {/* Measured contrast scrims ensuring >= 4.5:1 text legibility across every photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1912]/90 via-[#0A1912]/68 to-[#0A1912]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A1912]/80 via-transparent to-[#0A1912]/35"
        />
      </div>

      {/* Foreground Hero Content & Slideshow Controls */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-8 pt-14 sm:pb-10 sm:pt-20 lg:pb-12 lg:pt-24">
        <div className="max-w-2xl">{children}</div>

        {/* Minimal Slideshow Footer Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 sm:mt-16">
          <div className="flex items-center gap-2.5 text-xs text-zinc-200">
            <span className="font-mono font-semibold tabular-nums text-white">
              {slideNumber} / {slideTotal}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="truncate max-w-[260px] sm:max-w-md">
              {lang === "bn" ? activeSlide.captionBn : activeSlide.captionEn}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {/* Clickable progress bar segments */}
            <div
              role="tablist"
              aria-label={
                lang === "bn" ? "ছবির স্লাইড নির্বাচন করুন" : "Select background slide"
              }
              className="mr-2 hidden items-center sm:flex"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={
                      lang === "bn"
                        ? `স্লাইড ${index + 1}: ${slide.captionBn}`
                        : `Slide ${index + 1}: ${slide.captionEn}`
                    }
                    onClick={() => setActiveIndex(index)}
                    className="group flex min-h-10 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span
                      className={`block h-1 rounded-xs transition-all duration-200 ${
                        isSelected
                          ? "w-7 bg-white"
                          : "w-4 bg-white/35 group-hover:bg-white/65"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goToPrev}
              aria-label={lang === "bn" ? "আগের ছবি" : "Previous slide"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-black/25 text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? lang === "bn"
                    ? "স্লাইডশো চালু করুন"
                    : "Play slideshow"
                  : lang === "bn"
                    ? "স্লাইডশো থামান"
                    : "Pause slideshow"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-black/25 text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label={lang === "bn" ? "পরের ছবি" : "Next slide"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-black/25 text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
