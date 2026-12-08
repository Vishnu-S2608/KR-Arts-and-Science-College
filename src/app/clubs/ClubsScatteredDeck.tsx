"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ClubDetail } from "@/data/clubsData";

export interface CardPlacement {
  top: string;
  left: string;
  rotate: number;
  zIndex: number;
  suit: string;
  rank: string;
  accent: string;
}

export const CLUB_CARD_PLACEMENTS: Record<string, CardPlacement> = {
  ncc: {
    top: "6%",
    left: "4%",
    rotate: -11,
    zIndex: 12,
    suit: "♠",
    rank: "01",
    accent: "#021B4E",
  },
  nss: {
    top: "10%",
    left: "33%",
    rotate: 6,
    zIndex: 15,
    suit: "♥",
    rank: "02",
    accent: "#991B1B",
  },
  "leaders-club": {
    top: "5%",
    left: "64%",
    rotate: 12,
    zIndex: 11,
    suit: "♦",
    rank: "03",
    accent: "#B45309",
  },
  "sports-club": {
    top: "44%",
    left: "14%",
    rotate: 8,
    zIndex: 14,
    suit: "♣",
    rank: "04",
    accent: "#065F46",
  },
  "green-club": {
    top: "40%",
    left: "44%",
    rotate: -7,
    zIndex: 16,
    suit: "♠",
    rank: "05",
    accent: "#166534",
  },
  "arts-literary": {
    top: "43%",
    left: "71%",
    rotate: -12,
    zIndex: 13,
    suit: "♥",
    rank: "06",
    accent: "#6D28D9",
  },
};

const DEFAULT_PLACEMENT: CardPlacement = {
  top: "20%",
  left: "20%",
  rotate: 0,
  zIndex: 10,
  suit: "♠",
  rank: "01",
  accent: "#021B4E",
};

interface Props {
  clubs: ClubDetail[];
}

export default function ClubsScatteredDeck({ clubs }: Props) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [mobileIdx, setMobileIdx] = useState<number>(0);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 35) return;
    if (dx < 0) {
      setMobileIdx((prev) => (prev + 1) % clubs.length);
    } else {
      setMobileIdx((prev) => (prev - 1 + clubs.length) % clubs.length);
    }
  };

  return (
    <section className="relative w-full bg-[#F3EFE6] border-t border-slate-200/80 overflow-hidden">
      {/* Subtle felt / tabletop texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(2,27,78,0.06), transparent 45%), radial-gradient(circle at 80% 75%, rgba(197,155,39,0.12), transparent 50%)",
        }}
      />

      {/* Section Header */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-2 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span className="w-8 sm:w-12 h-[2px] bg-[#C59B27]" />
            <span className="text-[11px] font-bold tracking-widest text-[#021B4E] uppercase">
              6 Active Student Wings &bull; Click Any Card to Explore
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#021B4E] tracking-tight">
            Featured Student Wings &amp; Specialized Societies
          </h2>
        </div>

        <p className="text-xs text-slate-600 max-w-sm">
          Hover or swipe any card to bring it forward and click to open its full unit details, activities, and benefits.
        </p>
      </div>

      {/* DESKTOP: Full-Window Scattered Playing-Card Spread */}
      <div className="hidden lg:block relative w-full h-[82vh] min-h-[670px] max-h-[860px] max-w-[1520px] mx-auto px-6">
        {clubs.map((club) => {
          const placement = CLUB_CARD_PLACEMENTS[club.slug] ?? DEFAULT_PLACEMENT;
          const isHovered = hoveredSlug === club.slug;
          const isDimmed = hoveredSlug !== null && !isHovered;

          return (
            <Link
              key={club.slug}
              href={`/clubs/${club.slug}`}
              onMouseEnter={() => setHoveredSlug(club.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              style={{
                top: placement.top,
                left: placement.left,
                zIndex: isHovered ? 50 : placement.zIndex,
                transform: isHovered
                  ? "rotate(0deg) scale(1.07) translateY(-10px)"
                  : `rotate(${placement.rotate}deg) scale(1)`,
              }}
              className={`absolute w-[295px] xl:w-[325px] h-[395px] xl:h-[420px] bg-white rounded-[20px] p-3 border-2 transition-all duration-300 ease-out select-none flex flex-col justify-between ${
                isHovered
                  ? "border-[#C59B27] shadow-[0_28px_60px_rgba(2,27,78,0.32)]"
                  : "border-slate-200/90 shadow-[0_14px_34px_rgba(15,23,42,0.16)]"
              } ${isDimmed ? "opacity-90" : "opacity-100"}`}
            >
              {/* Inner Playing-Card Frame */}
              <div className="relative w-full h-full rounded-[14px] border border-slate-200/90 bg-[#FDFCF7] p-3 flex flex-col justify-between overflow-hidden">
                <div className="flex items-start justify-between gap-2 z-10">
                  <div
                    className="flex flex-col items-center leading-none font-heading font-extrabold"
                    style={{ color: placement.accent }}
                  >
                    <span className="text-base">{placement.rank}</span>
                    <span className="text-sm mt-0.5">{placement.suit}</span>
                  </div>

                  <span className="px-2 py-0.5 rounded-md text-[9.5px] font-bold uppercase tracking-wider bg-[#021B4E] text-[#FFD700] truncate max-w-[175px]">
                    {club.badge}
                  </span>
                </div>

                <div className="relative w-full h-[175px] xl:h-[190px] my-2 rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <Image
                    src={club.image}
                    alt={club.title}
                    fill
                    sizes="325px"
                    className="object-cover object-center transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/95 bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                      {club.category}
                    </span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center text-center px-1">
                  <h3 className="font-heading text-sm xl:text-[15px] font-extrabold text-[#021B4E] leading-snug line-clamp-2">
                    {club.shortTitle}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-600 leading-snug line-clamp-2">
                    {club.tagline}
                  </p>
                </div>

                <div className="flex items-end justify-between pt-1.5 border-t border-slate-200/70">
                  <span
                    className={`text-[11px] font-bold transition-colors ${
                      isHovered ? "text-[#0334A0]" : "text-slate-500"
                    }`}
                  >
                    Open Details &rarr;
                  </span>

                  <div
                    className="flex flex-col items-center leading-none font-heading font-extrabold rotate-180"
                    style={{ color: placement.accent }}
                  >
                    <span className="text-base">{placement.rank}</span>
                    <span className="text-sm mt-0.5">{placement.suit}</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* MOBILE & TABLET: Interactive Swipeable Fanned Playing-Card Deck */}
      <div
        className="lg:hidden py-8 px-4 select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative h-[430px] sm:h-[460px] flex items-center justify-center">
          {clubs.map((club, idx) => {
            const placement = CLUB_CARD_PLACEMENTS[club.slug] ?? DEFAULT_PLACEMENT;
            let offset = idx - mobileIdx;
            if (offset > clubs.length / 2) offset -= clubs.length;
            if (offset < -clubs.length / 2) offset += clubs.length;

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            return (
              <div
                key={club.slug}
                onClick={() => {
                  if (!isCenter) setMobileIdx(idx);
                }}
                style={{
                  transform: `translateX(${offset * 52}px) translateY(${absOffset * 10}px) rotate(${offset * 7}deg) scale(${isCenter ? 1 : 1 - absOffset * 0.08})`,
                  zIndex: 30 - absOffset,
                  opacity: isVisible ? (isCenter ? 1 : 0.85 - absOffset * 0.2) : 0,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={`absolute w-[270px] sm:w-[300px] h-[380px] sm:h-[405px] bg-white rounded-[20px] p-3 border-2 transition-all duration-400 ease-out ${
                  isCenter
                    ? "border-[#C59B27] shadow-[0_24px_48px_rgba(2,27,78,0.28)]"
                    : "border-slate-200/90 shadow-lg cursor-pointer"
                }`}
              >
                <div className="relative w-full h-full rounded-[14px] border border-slate-200/90 bg-[#FDFCF7] p-3 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex flex-col items-center leading-none font-heading font-extrabold"
                      style={{ color: placement.accent }}
                    >
                      <span className="text-sm">{placement.rank}</span>
                      <span className="text-xs mt-0.5">{placement.suit}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-[#021B4E] text-[#FFD700] truncate max-w-[165px]">
                      {club.badge}
                    </span>
                  </div>

                  <div className="relative w-full h-[165px] sm:h-[180px] my-2 rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                    <Image
                      src={club.image}
                      alt={club.title}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2 left-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-white bg-black/55 px-2 py-0.5 rounded">
                        {club.category}
                      </span>
                    </div>
                  </div>

                  <div className="text-center px-1">
                    <h3 className="font-heading text-base font-extrabold text-[#021B4E] leading-snug line-clamp-1">
                      {club.shortTitle}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-600 leading-snug line-clamp-2">
                      {club.tagline}
                    </p>
                  </div>

                  <div className="flex items-end justify-between pt-1.5 border-t border-slate-200/70">
                    {isCenter ? (
                      <Link
                        href={`/clubs/${club.slug}`}
                        className="text-xs font-bold text-[#0334A0] hover:text-[#021B4E] active:scale-95 transition-transform"
                      >
                        Open Details &rarr;
                      </Link>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400">
                        Tap to focus
                      </span>
                    )}
                    <div
                      className="flex flex-col items-center leading-none font-heading font-extrabold rotate-180"
                      style={{ color: placement.accent }}
                    >
                      <span className="text-sm">{placement.rank}</span>
                      <span className="text-xs mt-0.5">{placement.suit}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet Controls */}
        <div className="flex items-center justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={() =>
              setMobileIdx((prev) => (prev - 1 + clubs.length) % clubs.length)
            }
            aria-label="Previous club card"
            className="w-9 h-9 rounded-full bg-white border border-slate-300 text-[#021B4E] flex items-center justify-center shadow-xs active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-[#021B4E]">
            0{mobileIdx + 1} / 0{clubs.length}
          </span>

          <button
            type="button"
            onClick={() => setMobileIdx((prev) => (prev + 1) % clubs.length)}
            aria-label="Next club card"
            className="w-9 h-9 rounded-full bg-white border border-slate-300 text-[#021B4E] flex items-center justify-center shadow-xs active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
