"use client";

import Image from "next/image";
import Link from "next/link";
import type { ClubDetail } from "@/data/clubsData";
import { CLUB_CARD_PLACEMENTS } from "../ClubsScatteredDeck";

interface Props {
  club: ClubDetail;
  allClubs: ClubDetail[];
}

export default function ClubPageClient({ club, allClubs }: Props) {
  const otherClubs = allClubs.filter((c) => c.slug !== club.slug);
  const placement = CLUB_CARD_PLACEMENTS[club.slug] ?? {
    suit: "♠",
    rank: "01",
    accent: "#021B4E",
  };

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-slate-900">
      {/* 1. Breadcrumbs Bar */}
      <div className="bg-[#FAF8F2] border-b border-slate-200/80 py-3.5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0334A0] transition-colors">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/clubs" className="hover:text-[#0334A0] transition-colors">
            Clubs &amp; Societies
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-[#021B4E] font-bold truncate">
            {club.shortTitle}
          </span>
        </div>
      </div>

      {/* 2. Compact Hero Banner */}
      <section className="relative bg-[#021B4E] text-white overflow-hidden py-7 sm:py-9">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(3,52,160,0.6),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(197,155,39,0.25),transparent_50%)]" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#FFD700] text-black uppercase tracking-wider">
                  {placement.rank} {placement.suit} &bull; {club.badge}
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/10 text-white border border-white/20">
                  {club.category}
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {club.title}
              </h1>

              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#F5B83D]">
                Motto: &ldquo;{club.motto}&rdquo;
              </p>
            </div>

            <div className="lg:max-w-md lg:border-l lg:border-white/15 lg:pl-6 shrink-0">
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {club.tagline}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Link
                  href="/clubs"
                  className="px-3 py-1 rounded-full text-[11px] font-bold bg-white text-[#021B4E] hover:bg-[#FFD700] transition-colors"
                >
                  &larr; Back to All Cards
                </Link>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 border border-white/15 text-white">
                  {club.affiliation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content Two-Column Layout (Playing-Card Theme) */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Column */}
          <main className="lg:col-span-8 space-y-8">
            {/* Playing-Card Photo Banner */}
            <div className="bg-white rounded-[24px] p-3 border-2 border-slate-200/90 hover:border-[#C59B27] shadow-[0_16px_38px_rgba(15,23,42,0.12)] transition-all duration-500 group">
              <div className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden border border-slate-200 bg-slate-900">
                <Image
                  src={club.image}
                  alt={club.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />

                {/* Top-Left Card Index */}
                <div className="absolute top-3.5 left-3.5 z-20 bg-white/95 backdrop-blur-xs rounded-xl px-3 py-1.5 shadow-sm flex flex-col items-center leading-none font-heading font-extrabold">
                  <span className="text-base" style={{ color: placement.accent }}>
                    {placement.rank}
                  </span>
                  <span className="text-sm mt-0.5" style={{ color: placement.accent }}>
                    {placement.suit}
                  </span>
                </div>

                {/* Top-Right Mirrored Card Index */}
                <div className="absolute top-3.5 right-3.5 z-20 bg-white/95 backdrop-blur-xs rounded-xl px-3 py-1.5 shadow-sm flex flex-col items-center leading-none font-heading font-extrabold rotate-180">
                  <span className="text-base" style={{ color: placement.accent }}>
                    {placement.rank}
                  </span>
                  <span className="text-sm mt-0.5" style={{ color: placement.accent }}>
                    {placement.suit}
                  </span>
                </div>

                <div className="absolute bottom-4 left-6 right-6 z-20 text-white">
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white drop-shadow">
                    {club.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Overview Card */}
            <div className="bg-white p-3 rounded-[22px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[15px] border border-slate-200/80 bg-[#FDFCF7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#C59B27]" />
                    <h2 className="font-heading text-2xl font-bold text-[#021B4E]">
                      About {club.shortTitle}
                    </h2>
                  </div>
                  <span
                    className="text-lg font-bold opacity-75"
                    style={{ color: placement.accent }}
                  >
                    {placement.suit}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {club.overview}
                </p>
              </div>
            </div>

            {/* Aims & Core Objectives */}
            <div className="bg-white p-3 rounded-[22px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[15px] border border-slate-200/80 bg-[#FDFCF7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#C59B27]" />
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#021B4E]">
                      Aims &amp; Core Objectives
                    </h3>
                  </div>
                  <span
                    className="text-lg font-bold opacity-75"
                    style={{ color: placement.accent }}
                  >
                    {placement.suit}
                  </span>
                </div>
                <div className="space-y-3">
                  {club.aims.map((aim, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-3"
                    >
                      <span className="font-mono text-xs font-bold text-[#C59B27] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{aim}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Activities & Training Modules */}
            <div className="bg-white p-3 rounded-[22px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[15px] border border-slate-200/80 bg-[#FDFCF7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#C59B27]" />
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#021B4E]">
                      Training Activities &amp; Initiatives
                    </h3>
                  </div>
                  <span
                    className="text-lg font-bold opacity-75"
                    style={{ color: placement.accent }}
                  >
                    {placement.suit}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {club.activities.map((act, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-white border border-slate-200 hover:border-[#C59B27] transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-[#0334A0] block mb-2">
                          MODULE 0{idx + 1}
                        </span>
                        <h4 className="font-heading text-base font-bold text-[#021B4E] mb-2">
                          {act.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {act.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Student Benefits & Opportunities */}
            <div className="bg-white p-3 rounded-[22px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[15px] border border-slate-200/80 bg-[#FDFCF7] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#C59B27]" />
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#021B4E]">
                      Student Benefits &amp; Career Advantages
                    </h3>
                  </div>
                  <span
                    className="text-lg font-bold opacity-75"
                    style={{ color: placement.accent }}
                  >
                    {placement.suit}
                  </span>
                </div>
                <div className="space-y-3">
                  {club.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-[#0334A0]/15 text-xs sm:text-sm text-slate-800 leading-relaxed flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#0334A0] mt-1.5 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>

          {/* Right Sticky Sidebar (Playing-Card Theme) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            {/* Unit Facts Card */}
            <div className="bg-white p-2.5 rounded-[20px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[14px] border border-slate-200/80 bg-[#FDFCF7] p-5">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/80">
                  <h4 className="font-heading text-base font-bold text-[#021B4E]">
                    Unit At A Glance
                  </h4>
                  <span
                    className="text-sm font-extrabold"
                    style={{ color: placement.accent }}
                  >
                    {placement.rank} {placement.suit}
                  </span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Category:</span>
                    <span className="font-bold text-slate-900 text-right">
                      {club.category}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Motto:</span>
                    <span className="font-bold text-[#C59B27] text-right italic">
                      {club.motto}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Affiliation:</span>
                    <span className="font-bold text-[#0334A0] text-right">
                      {club.badge}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-500">Eligibility:</span>
                    <span className="font-bold text-slate-900">
                      All Enrolled Students
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Officer in Charge Card */}
            <div className="bg-white p-2.5 rounded-[20px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[14px] border border-slate-200/80 bg-[#FDFCF7] p-5">
                <span className="text-[10px] font-bold text-[#C59B27] uppercase tracking-wider block mb-1">
                  FACULTY COORDINATOR
                </span>
                <h4 className="font-heading text-base font-bold text-[#021B4E]">
                  {club.officerInCharge.role}
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  {club.officerInCharge.department}
                </p>
                <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-200">
                  Coordinating annual schedules, camps, student registrations, and university examinations.
                </p>
              </div>
            </div>

            {/* Other Clubs Switcher */}
            <div className="bg-white p-2.5 rounded-[20px] border-2 border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="rounded-[14px] border border-slate-200/80 bg-[#FDFCF7] p-5">
                <h4 className="font-heading text-base font-bold text-[#021B4E] mb-3 pb-2 border-b border-slate-200/80">
                  Explore Other Club Cards
                </h4>

                <div className="space-y-2">
                  {otherClubs.map((other) => {
                    const otherCard = CLUB_CARD_PLACEMENTS[other.slug] ?? {
                      suit: "♠",
                      rank: "01",
                      accent: "#021B4E",
                    };
                    return (
                      <Link
                        key={other.slug}
                        href={`/clubs/${other.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-white text-xs font-semibold text-slate-700 hover:text-[#021B4E] border border-slate-200/70 hover:border-[#C59B27] transition-all group"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className="font-heading font-extrabold"
                            style={{ color: otherCard.accent }}
                          >
                            {otherCard.rank} {otherCard.suit}
                          </span>
                          <span className="truncate">{other.shortTitle}</span>
                        </span>
                        <span className="text-slate-400 group-hover:text-[#C59B27] group-hover:translate-x-0.5 transition-all shrink-0">
                          &rarr;
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Information Desk */}
            <div className="bg-[#021B4E] text-white p-6 rounded-[20px] border-2 border-[#C59B27]/60 shadow-[0_12px_30px_rgba(2,27,78,0.2)]">
              <span className="text-[10px] font-bold text-[#F5B83D] uppercase tracking-wider block mb-1">
                CAMPUS INFORMATION DESK
              </span>
              <h4 className="font-heading text-base font-bold text-white mb-2">
                Questions on Student Activities?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Reach out to our campus office for event dates, participation criteria, and tournament schedules.
              </p>
              <a
                href="tel:+918012530006"
                className="w-full flex items-center justify-center py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors"
              >
                Call +91 80125 30006
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
