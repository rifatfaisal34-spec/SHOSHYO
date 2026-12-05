"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Droplets, Sprout } from "lucide-react";

interface SafeMediaProps {
  src?: StaticImageData;
  alt: string;
  visualKind?: "irrigation" | "bioprotect";
  title?: string;
  subtitle?: string;
  priority?: boolean;
  className?: string;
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

  if (
    visualKind === "irrigation" ||
    visualKind === "bioprotect" ||
    !src ||
    hasError
  ) {
    const isIrrigation = visualKind === "irrigation";
    const isBioProtect = visualKind === "bioprotect";
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ECEAE3] p-6 text-zinc-900 ${className}`}
      >
        <div className="flex items-center justify-between text-xs font-medium tracking-wide text-zinc-600">
          <span className="uppercase">{subtitle || "Field Hardware"}</span>
          <span className="font-mono tabular-nums text-zinc-500">
            {isBioProtect ? "ZERO-RESIDUE" : "16MM · UV"}
          </span>
        </div>

        <div className="my-auto flex flex-col items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-300/80 bg-[#FAF9F6] text-[#1B4332]">
            {isIrrigation ? (
              <Droplets className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Sprout className="h-5 w-5" strokeWidth={1.75} />
            )}
          </div>
          <p className="font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-zinc-900">
            {title || alt}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-300/70 pt-3 text-xs text-zinc-600">
          <span>
            {isBioProtect ? "10 Traps · 1 Acre Plot" : "0.25 Acre Coverage"}
          </span>
          <span className="font-mono tabular-nums">
            {isBioProtect ? "60-Day Lure" : "400m Lateral"}
          </span>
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
