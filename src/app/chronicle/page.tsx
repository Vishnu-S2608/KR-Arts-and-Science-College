"use client";

import { useState } from "react";
import Link from "next/link";
import { CHRONICLES_DATA } from "@/data/chroniclesData";
import ChronicleShelf3D from "@/components/chronicle/ChronicleShelf3D";

const YEAR_TABS = [
  { key: "all", label: "All Chronicles" },
  { key: "2025-26", label: "Academic Year 2025-26" },
  { key: "2024-25", label: "Academic Year 2024-25" },
  { key: "2022-23", label: "Establishment 2022-23" },
];

export default function ChroniclePage() {
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const filtered =
    selectedYear === "all"
      ? CHRONICLES_DATA
      : CHRONICLES_DATA.filter((item) => item.year === selectedYear);

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-900 w-full overflow-x-hidden">
      {/* 1. Breadcrumbs (Fluid Full-Width) */}
      <div className="bg-[#FAF8F2] border-b border-slate-200/80 py-3.5 w-full">
        <div className="w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 flex items-center gap-2 text-xs font-semibold text-black/70">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-black font-bold">Campus Chronicle Shelf</span>
        </div>
      </div>

      {/* 2. Compact Hero Section (Full-Bleed 100vw Background, Fluid Container) */}
      <section className="relative bg-[#021B4E] text-white overflow-hidden py-7 sm:py-10 md:py-12 w-full">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(3,52,160,0.6),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,215,0,0.25),transparent_50%)]" />

        <div className="w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-10">
            {/* Left: Titles & Badges */}
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-tl-[7px] rounded-br-[7px] text-[10px] font-bold bg-[#FFD700] text-black uppercase tracking-wider">
                  Campus Archives &bull; Est. 2023
                </span>
                <span className="px-3 py-1 rounded-tl-[7px] rounded-br-[7px] text-[10px] font-bold bg-white/10 text-white border border-white/20">
                  Madurai Kamaraj University Affiliated
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Campus Chronicle &amp; Milestones Shelf
              </h1>
            </div>

            {/* Right: Description */}
            <div className="lg:max-w-xl lg:border-l lg:border-white/15 lg:pl-8 shrink-0">
              <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
                Browse our real 3D archive shelf of historical editions. Select any release volume on the curved platter to inspect its spine and open its dedicated chronicle page.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-tl-[6px] rounded-br-[6px] text-xs font-semibold bg-white/10 border border-white/15 text-white">
                  8 Documented Volumes
                </span>
                <span className="px-3 py-1 rounded-tl-[6px] rounded-br-[6px] text-xs font-semibold bg-[#FFD700] text-black font-bold">
                  Interactive 3D Platter
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Year Filter Tabs (Fluid Full-Width) */}
      <div className="sticky top-[72px] z-30 bg-white border-b border-slate-200 shadow-xs w-full">
        <div className="w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2.5 overflow-x-auto py-3.5 scrollbar-none">
            {YEAR_TABS.map((tab) => {
              const isActive = selectedYear === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedYear(tab.key)}
                  className={`px-5 sm:px-6 py-2 rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-150 cursor-pointer shadow-none ${
                    isActive
                      ? "bg-[#021B4E] text-[#FFD700] border-2 border-[#FFD700]"
                      : "bg-[#FDFCF7] text-black hover:text-black hover:bg-[#FBF2D4] border border-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. THE 3D SHELF PLATTER (Seamless Full-Bleed Studio Floor with Auto-Sizing) */}
      <section className="w-full bg-[#ECECEE] border-b border-slate-300/80 overflow-hidden">
        <ChronicleShelf3D items={filtered} />
      </section>

      {/* 5. Fluid Responsive Archival Catalog Directory (Fluid Auto-Sizing Grid on Zoom In / Zoom Out) */}
      <section className="py-20 sm:py-28 lg:py-32 bg-white w-full border-t border-slate-200/80">
        <div className="w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Section Heading & Count with Fluid Spacing */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16 pb-5 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 sm:w-12 h-[2px] bg-[#FFD700] rounded-full" />
                <span className="text-xs sm:text-sm font-mono font-bold tracking-widest uppercase text-slate-500">
                  Permanent Records Index &bull; Documented Milestones
                </span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                Archival Catalog Directory
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-mono font-bold text-slate-700 bg-slate-100 px-4 py-2 rounded-tl-[8px] rounded-br-[8px] border border-slate-200">
                {filtered.length} Indexed Releases
              </span>
            </div>
          </div>

          {/* 
             Fluid Auto-Fitting Grid:
             Adapts gracefully across 1, 2, 3, 4, 5, or 6 columns as screen width or zoom expands!
          */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-4 3xl:grid-cols-6 gap-8 sm:gap-10 md:gap-12 lg:gap-14 items-stretch">
            {filtered.map((item) => (
              <Link
                key={item.id}
                href={`/chronicle/${item.slug}`}
                className="group p-7 sm:p-8 md:p-9 rounded-tl-[24px] rounded-br-[24px] rounded-tr-none rounded-bl-none border-2 border-slate-200/90 hover:border-[#FFD700] hover:-translate-y-2 hover:shadow-xl bg-white transition-all duration-300 flex flex-col justify-between cursor-pointer min-h-[200px] relative overflow-hidden"
              >
                {/* Top Accent Hover Line */}
                <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#FFD700]/0 to-transparent group-hover:via-[#FFD700] transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Top Bar with Signature KR Corner Badges */}
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span className="px-3 py-1 rounded-tl-[6px] rounded-br-[6px] bg-[#021B4E] text-[#FFD700] font-bold text-[11px] sm:text-xs tracking-wide border border-[#FFD700]/40 uppercase shadow-none">
                      {item.catalogNo}
                    </span>
                    <span className="text-slate-600 font-bold bg-slate-100 px-3 py-1 rounded-tl-[6px] rounded-br-[6px] border border-slate-200 text-[11px] sm:text-xs">
                      {item.year}
                    </span>
                  </div>

                  {/* Category Tag */}
                  <span className="text-[10.5px] sm:text-xs font-mono font-bold text-[#0334A0] uppercase tracking-wider block mb-2.5">
                    {item.category}
                  </span>

                  {/* Title ONLY */}
                  <h4 className="font-heading text-base sm:text-lg lg:text-xl font-bold text-slate-900 group-hover:text-black transition-colors leading-snug">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
