import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X, ArrowLeft, ArrowUpRight } from "lucide-react";
import { CHRONICLES_DATA } from "@/data/chroniclesData";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return CHRONICLES_DATA.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ChronicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const chronicle = CHRONICLES_DATA.find((c) => c.slug === slug);

  if (!chronicle) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#ECEEF0] text-slate-900 relative overflow-hidden flex flex-col justify-between">
      {/* Studio Lighting Background Vignette matching Image 2 */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,255,255,0.9)_0%,rgba(235,238,240,0.7)_40%,rgba(215,220,224,0.95)_100%)]" />

      {/* =========================================================================
          TOP NAVIGATION BAR (Exact Match of Image 2)
          [HERO SECTION] THE SHELF   |   SABLE RECORDS / KR ARCHIVES   |   (X)
         ========================================================================= */}
      <header className="relative z-30 w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-5 sm:py-6 flex items-center justify-between">
        {/* Pill Back Button */}
        <Link
          href="/chronicle"
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full border border-slate-400/80 bg-white/70 hover:bg-slate-900 hover:text-white backdrop-blur-xs text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 shadow-xs cursor-pointer group"
        >
          <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white group-hover:bg-[#FFD700] group-hover:text-black text-[9px] font-bold">
            ARCHIVE
          </span>
          <span className="text-slate-800 group-hover:text-white">&larr; THE SHELF</span>
        </Link>

        {/* Center Label */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
            KR ARTS &amp; SCIENCE ARCHIVES &bull; {chronicle.catalogNo}
          </span>
        </div>

        {/* Circular Close Button (X) */}
        <Link
          href="/chronicle"
          aria-label="Close and return to shelf"
          className="w-10 h-10 rounded-full bg-slate-900 text-white hover:bg-[#0334A0] flex items-center justify-center transition-all shadow-md cursor-pointer"
        >
          <X className="w-4 h-4" />
        </Link>
      </header>

      {/* =========================================================================
          MAIN EDITORIAL CONTENT (Exact 2-Column Split from Image 2)
         ========================================================================= */}
      <main className="relative z-20 w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Metadata, Big Title, Body, Tracklist */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* 1. Tagline: • CATEGORY • YEAR */}
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600 mb-2 tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#0334A0]" />
              <span className="uppercase">{chronicle.category}</span>
              <span>&bull;</span>
              <span>{chronicle.year}</span>
            </div>

            {/* 2. Subtitle */}
            <p className="text-sm sm:text-base font-mono text-slate-500 mb-1.5">
              {chronicle.subtitle}
            </p>

            {/* 3. Main Title (Big, bold typography) */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-4">
              {chronicle.title}
            </h1>

            {/* 4. Specs Line (e.g. 5 TRACKS / 58 MIN / BLACK DISC) */}
            <div className="text-xs font-mono font-bold text-slate-500 tracking-wider uppercase mb-5 pb-3 border-b border-slate-300/80">
              {chronicle.metaSpecs}
            </div>

            {/* 5. Main Narrative Paragraphs */}
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
              {chronicle.description}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
              {chronicle.extendedBody}
            </p>

            {/* 6. Milestone Chapters / Tracklist (Exact match of Image 2) */}
            <div className="space-y-3 mb-8">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-3">
                Milestone Proceedings &amp; Record Chapters:
              </span>
              {chronicle.chapters.map((ch) => (
                <div
                  key={ch.no}
                  className="flex items-center justify-between text-xs sm:text-sm font-mono border-b border-slate-300/40 pb-2 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 group-hover:text-slate-900 font-bold">
                      {ch.no}
                    </span>
                    <span className="text-slate-800 font-semibold group-hover:text-[#0334A0] transition-colors">
                      {ch.title}
                    </span>
                  </div>
                  <span className="text-slate-400 text-xs shrink-0 pl-4">
                    {ch.duration}
                  </span>
                </div>
              ))}
            </div>

            {/* 7. Action Link CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={chronicle.relatedLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#021B4E] text-[#FFD700] hover:bg-[#0334A0] transition-all shadow-md"
              >
                <span>{chronicle.relatedLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/chronicle"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 border border-slate-300 bg-white/60 hover:bg-white transition-all shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Shelf</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Floating 3D Book Cover Artwork in Perspective (NO CD DRIVE CIRCLE) */}
          <div className="lg:col-span-5 flex items-center justify-center py-6 sm:py-10">
            <div
              className="relative w-[280px] sm:w-[340px] md:w-[390px] aspect-square rounded-2xl overflow-hidden bg-white shadow-[0_30px_70px_rgba(0,0,0,0.35)] border border-slate-300 transition-transform duration-700 hover:rotate-1 hover:scale-105"
              style={{
                perspective: "1000px",
                transform: "rotateY(-6deg) rotateX(4deg)",
                boxShadow: "20px 30px 60px rgba(0,0,0,0.28), -5px -5px 25px rgba(255,255,255,0.8)",
              }}
            >
              {/* Spine edge indicator on left */}
              <div
                className="absolute top-0 bottom-0 left-0 w-3 z-20 pointer-events-none"
                style={{
                  backgroundColor: chronicle.spineColor,
                  boxShadow: "inset -2px 0 6px rgba(0,0,0,0.4)",
                }}
              />

              {/* Cover Artwork Header */}
              <div className="absolute top-0 left-3 right-0 p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10 flex items-center justify-between text-white">
                <div>
                  <span className="text-[10px] font-mono text-[#FFD700] block uppercase tracking-wider">
                    {chronicle.subtitle}
                  </span>
                  <h3 className="font-heading text-sm sm:text-base font-bold leading-tight">
                    {chronicle.title}
                  </h3>
                </div>
                <span className="text-[10px] font-mono bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded border border-white/20">
                  {chronicle.catalogNo}
                </span>
              </div>

              {/* Cover Photo */}
              <Image
                src={chronicle.image}
                alt={chronicle.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center brightness-95 contrast-105"
              />

              {/* Bottom Badge Bar */}
              <div className="absolute bottom-0 left-3 right-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 flex items-center justify-between text-white text-xs font-mono">
                <span className="text-[#FFD700] font-bold">{chronicle.badgeLabel}</span>
                <span className="text-slate-300">{chronicle.year}</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer Meta Bar */}
      <footer className="relative z-20 w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-4 border-t border-slate-300/60 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-2">
        <div>
          KR Arts and Science College &bull; Accredited &amp; Affiliated with Madurai Kamaraj University
        </div>
        <div className="flex items-center gap-4">
          <Link href="/chronicle" className="hover:text-slate-900 transition-colors">
            All 8 Volumes
          </Link>
          <span>&bull;</span>
          <Link href="/events" className="hover:text-slate-900 transition-colors">
            Events Hub
          </Link>
        </div>
      </footer>
    </div>
  );
}
