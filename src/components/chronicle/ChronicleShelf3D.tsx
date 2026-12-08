"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ChronicleItem } from "@/data/chroniclesData";

interface ChronicleShelf3DProps {
  items: ChronicleItem[];
}

export default function ChronicleShelf3D({ items }: ChronicleShelf3DProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const shelfRef = useRef<HTMLDivElement>(null);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeItem = items[activeIndex] || items[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  }, [items.length]);

  // Reliable Auto-Scroll every 3.8 seconds (< 5 seconds)
  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
    if (items.length > 1) {
      autoPlayTimerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }, 3800);
    }
  }, [items.length]);

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [resetAutoPlay]);

  // Manual navigation handlers that reset auto-scroll
  const manualPrev = useCallback(() => {
    handlePrev();
    resetAutoPlay();
  }, [handlePrev, resetAutoPlay]);

  const manualNext = useCallback(() => {
    handleNext();
    resetAutoPlay();
  }, [handleNext, resetAutoPlay]);

  const manualSelect = (idx: number) => {
    setActiveIndex(idx);
    resetAutoPlay();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") manualPrev();
      if (e.key === "ArrowRight") manualNext();
      if (e.key === "Enter" || e.key === " ") {
        router.push(`/chronicle/${activeItem.slug}`);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [manualPrev, manualNext, activeItem.slug, router]);

  // Open detail page on click
  const handleOpenRelease = (item: ChronicleItem) => {
    router.push(`/chronicle/${item.slug}`);
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#ECECEE] text-slate-800 py-10 sm:py-16 md:py-20 px-2 sm:px-6 select-none flex flex-col items-center justify-center min-h-[clamp(650px,50vw,980px)]">
      {/* Seamless Full-Bleed Studio Lighting Gradient */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.94)_0%,rgba(236,236,238,0.72)_45%,rgba(215,215,220,0.98)_100%)]" />

      {/* Main 3D Library Shelf Stage (Auto-sizing with viewport units) */}
      <div
        ref={shelfRef}
        className="relative w-full h-[clamp(420px,34vw,660px)] flex items-center justify-center overflow-visible"
        style={{ perspective: "1500px" }}
      >
        {/* Curved Turntable Platter Arc (Fluidly scales with screen width and zoom) */}
        <div
          className="absolute bottom-4 sm:bottom-6 md:bottom-8 w-[clamp(850px,88vw,2300px)] h-[clamp(200px,18vw,420px)] rounded-[50%] pointer-events-none transition-transform duration-700"
          style={{
            transform: "rotateX(74deg) translateZ(-40px)",
            background: "radial-gradient(ellipse at center, #D8D8DE 0%, #CACACB 55%, #B2B2B8 100%)",
            boxShadow: "0 35px 80px rgba(0,0,0,0.2), inset 0 2px 14px rgba(255,255,255,0.8)",
          }}
        >
          {/* Perforated Dot Pattern on Shelf Edge */}
          <div className="absolute inset-2 rounded-[50%] border-2 border-slate-400/40 border-dashed" />
          <div className="absolute inset-5 rounded-[50%] border border-slate-400/25" />
        </div>

        {/* 
           3D LIBRARY SHELF:
           - Center active book faces front (full cover)
           - Adjacent back cards show ONLY THE SPINE WITH TITLE
           - Spacing and sizes scale fluidly with screen width / zoom!
        */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((item, idx) => {
            const delta = idx - activeIndex;
            const isCenter = delta === 0;

            let posX = 0;
            let posZ = 0;
            let rotY = 0;
            let scale = 1;

            if (isCenter) {
              posX = 0;
              posZ = 65;
              rotY = 0;
              scale = 1;
            } else if (delta < 0) {
              const step = Math.abs(delta);
              // Fluid spacing scaling with viewport width
              posX = -210 - (step - 1) * 62;
              posZ = -step * 20;
              rotY = 28 + step * 2; // Lite slant
              scale = Math.max(0.85, 1 - step * 0.03);
            } else {
              const step = delta;
              posX = 210 + (step - 1) * 62;
              posZ = -step * 20;
              rotY = -(28 + step * 2); // Lite slant
              scale = Math.max(0.85, 1 - step * 0.03);
            }

            const zIndex = 50 - Math.abs(delta);
            const opacity = Math.max(0.85, 1 - Math.abs(delta) * 0.04);

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (isCenter) {
                    handleOpenRelease(item);
                  } else {
                    manualSelect(idx);
                  }
                }}
                className="absolute transition-all duration-600 ease-out cursor-pointer group"
                style={{
                  transform: `translateX(${posX}px) translateZ(${posZ}px) rotateY(${rotY}deg) scale(${scale})`,
                  zIndex,
                  opacity,
                  transformStyle: "preserve-3d",
                }}
              >
                {isCenter ? (
                  /* ============================================================
                     1. CENTER ACTIVE BOOK (Auto-sizing with clamp / vw)
                     ============================================================ */
                  <div
                    className="relative w-[clamp(290px,25vw,500px)] h-[clamp(310px,27vw,540px)] rounded-xl overflow-hidden bg-white shadow-[0_25px_60px_rgba(0,0,0,0.38)] border-2 border-[#FFD700] flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-300"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Left Spine Thickness Depth */}
                    <div
                      className="absolute top-0 bottom-0 -left-[28px] w-[28px] origin-right"
                      style={{
                        backgroundColor: item.spineColor,
                        transform: "rotateY(-90deg)",
                        boxShadow: "inset -4px 0 10px rgba(0,0,0,0.35)",
                      }}
                    />

                    {/* Top Book Header */}
                    <div className="p-3.5 sm:p-5 bg-white/95 border-b border-slate-200/80 flex items-center justify-between z-10">
                      <div>
                        <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase block tracking-wider">
                          {item.subtitle}
                        </span>
                        <h4 className="font-heading text-sm sm:text-base lg:text-lg font-bold text-slate-900 leading-tight">
                          {item.title}
                        </h4>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                        {item.catalogNo}
                      </span>
                    </div>

                    {/* Book Cover Artwork Image */}
                    <div className="relative flex-1 w-full bg-slate-800 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="500px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                      {/* Cover Badge & Category at Bottom */}
                      <div className="absolute bottom-3.5 left-4 right-4 z-10 flex items-center justify-between">
                        <span className="text-[10px] sm:text-xs font-mono font-bold text-white bg-black/65 px-3 py-1 rounded backdrop-blur-xs uppercase border border-white/20">
                          {item.category}
                        </span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-[#FFD700]">
                          {item.badgeLabel}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Footnote Bar */}
                    <div className="p-3 bg-slate-900 text-white flex items-center justify-between text-[10px] sm:text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
                        <span className="text-slate-200 font-bold">CLICK TO OPEN RELEASE</span>
                      </div>
                      <span className="text-slate-400 font-bold">{item.year}</span>
                    </div>
                  </div>
                ) : (
                  /* ============================================================
                     2. LIBRARY SHELF BACK BOOKS: ONLY SPINE WITH TITLE VISIBLE
                     (Auto-sizing with clamp / vw)
                     ============================================================ */
                  <div
                    className="relative w-[clamp(52px,4vw,72px)] h-[clamp(310px,27vw,540px)] rounded-md shadow-[0_16px_35px_rgba(0,0,0,0.28)] border-t border-b border-black/20 flex flex-col justify-between items-center py-5 px-1 cursor-pointer transition-all hover:brightness-110 hover:-translate-y-1"
                    style={{
                      backgroundColor: item.spineColor,
                      color: item.textColor || "#FFFFFF",
                      boxShadow:
                        "inset 3px 0 6px rgba(255,255,255,0.3), inset -3px 0 8px rgba(0,0,0,0.45), 0 10px 25px rgba(0,0,0,0.2)",
                    }}
                  >
                    {/* Top of Spine: Catalog ID */}
                    <span className="text-[10px] sm:text-xs font-mono font-black tracking-widest opacity-95">
                      {item.catalogNo}
                    </span>

                    {/* Spine Body: Only Title Alone */}
                    <div
                      className="flex-1 flex items-center justify-center my-3 px-0.5"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      <span className="text-xs sm:text-sm lg:text-base font-heading font-extrabold tracking-wider whitespace-nowrap drop-shadow-md">
                        {item.spineTitle || item.title}
                      </span>
                    </div>

                    {/* Bottom of Spine: Year & Dot Emblem */}
                    <div className="flex flex-col items-center gap-1.5 opacity-90">
                      <span className="text-[10px] sm:text-xs font-mono font-bold tracking-tight">
                        {item.numericYear}
                      </span>
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-current opacity-80" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Shelf Rim Perforated Edge Band (Fluid width) */}
      <div className="w-full max-w-[clamp(600px,65vw,1400px)] mx-auto my-3 flex items-center justify-center px-4">
        <div className="w-full h-3 rounded-full bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 flex items-center justify-around px-4 opacity-70">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="w-1 h-1 rounded-full bg-slate-600/40" />
          ))}
        </div>
      </div>

      {/* Navigation Controls & Center Active Chronicle Info (Fluid scaling) */}
      <div className="relative z-20 w-full max-w-[clamp(650px,60vw,1300px)] mx-auto mt-6 flex items-center justify-between gap-4 px-4">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={manualPrev}
          aria-label="Previous chronicle"
          className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-300 shadow-md flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
        >
          <ArrowLeft className="w-5 sm:w-6 h-5 sm:h-6" />
        </button>

        {/* Center Info: Dot + Catalog + Category / Big Title / Subtitle & Year */}
        <div
          onClick={() => handleOpenRelease(activeItem)}
          className="text-center cursor-pointer group flex-1 px-4"
        >
          {/* Top Line: Dot + Catalog + Category */}
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm lg:text-base font-mono text-slate-500 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0334A0]" />
            <span className="font-bold text-slate-700 tracking-wider">
              {activeItem.catalogNo} &bull; {activeItem.category}
            </span>
          </div>

          {/* Main Title (Fluid clamp sizing) */}
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl font-extrabold text-slate-900 group-hover:text-[#0334A0] transition-colors leading-tight">
            {activeItem.title}
          </h3>

          {/* Subtitle & Year */}
          <p className="text-xs sm:text-sm lg:text-base font-mono text-slate-500 mt-1.5">
            {activeItem.subtitle}, <span className="font-bold text-slate-700">{activeItem.year}</span>
          </p>
        </div>

        {/* Right Arrow Button (Dark Button with White Arrow) */}
        <button
          type="button"
          onClick={manualNext}
          aria-label="Next chronicle"
          className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-slate-900 hover:bg-[#0334A0] text-white shadow-md flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
        >
          <ArrowRight className="w-5 sm:w-6 h-5 sm:h-6" />
        </button>
      </div>
    </div>
  );
}
