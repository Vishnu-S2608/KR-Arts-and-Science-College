import { Metadata } from "next";
import Link from "next/link";
import { CLUBS_DATA } from "@/data/clubsData";
import ClubsScatteredDeck from "./ClubsScatteredDeck";

export const metadata: Metadata = {
  title: "Student Clubs, NCC Cadet Wing & NSS Societies | KR Arts And Science College",
  description:
    "Discover student clubs, NCC cadet wing, NSS community outreach, KR Leaders Club, and sports societies at KR Arts And Science College, Madurai.",
};

export default function ClubsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-900">
      {/* 1. Breadcrumbs Bar */}
      <div className="bg-[#FAF8F2] border-b border-slate-200/80 py-3.5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center gap-2 text-xs font-semibold text-black/70">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-black font-bold">Clubs, NCC &amp; NSS</span>
        </div>
      </div>

      {/* 2. Compact Hero Banner */}
      <section className="relative bg-[#021B4E] text-white overflow-hidden py-7 sm:py-9">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(3,52,160,0.6),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,215,0,0.25),transparent_50%)]" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-tl-[7px] rounded-br-[7px] rounded-tr-none rounded-bl-none text-[10px] font-bold bg-[#FFD700] text-black uppercase tracking-wider shadow-none">
                  Co-Curricular Life
                </span>
                <span className="px-3 py-1 rounded-tl-[7px] rounded-br-[7px] rounded-tr-none rounded-bl-none text-[10px] font-bold bg-white/10 text-white border border-white/20 shadow-none">
                  Madurai Kamaraj University &bull; 7 TN BN NCC
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Student Clubs, NCC Cadet Wing &amp; NSS Outreach
              </h1>
            </div>

            <div className="lg:max-w-md lg:border-l lg:border-white/15 lg:pl-6 shrink-0">
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Explore our active co-curricular units fostering patriotic character, rural community empowerment, youth civic governance, athletic championships, and artistic expression.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-semibold bg-white/10 border border-white/15 text-white">
                  6 Active Wings
                </span>
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-semibold bg-white/10 border border-white/15 text-white">
                  Direct SSB Commission
                </span>
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-bold bg-[#FFD700] text-black">
                  MKU NSS Unit
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Window Random-Spread Playing Cards Showcase */}
      <ClubsScatteredDeck clubs={CLUBS_DATA} />
    </div>
  );
}
