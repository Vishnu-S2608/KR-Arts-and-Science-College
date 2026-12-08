import type { Metadata } from "next";
import { COURSES_DATA } from "@/data/coursesData";
import AcademicsCoverflow from "./AcademicsCoverflow";

export const metadata: Metadata = {
  title: "Undergraduate Degree Programmes | KR Arts and Science College",
  description:
    "Explore 11 career-oriented undergraduate programmes affiliated with Madurai Kamaraj University across Computing, AI, Commerce, Aviation, Sciences, and Humanities.",
};

export default function AcademicsIndexPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-900">
      {/* Compact Hero Header */}
      <section className="bg-[#021B4E] text-white py-7 sm:py-9 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(3,52,160,0.6),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(197,155,39,0.3),transparent_50%)]" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-tl-[7px] rounded-br-[7px] rounded-tr-none rounded-bl-none bg-white/10 text-[#F5B83D] border border-white/15 text-[10px] font-bold mb-2.5 shadow-none">
                <span>Madurai Kamaraj University Affiliation</span>
              </div>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Academic Programmes &amp; Curriculum
              </h1>
            </div>

            <div className="lg:max-w-md lg:border-l lg:border-white/15 lg:pl-6 shrink-0">
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                11 Career-Driven Undergraduate Degrees engineered with modern practical syllabi, dedicated laboratory centers, and 100% placement support.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-semibold bg-white/10 border border-white/15 text-white">
                  11 UG Degrees
                </span>
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-semibold bg-white/10 border border-white/15 text-white">
                  Modern Practical Labs
                </span>
                <span className="px-2.5 py-0.5 rounded-tl-[6px] rounded-br-[6px] text-[11px] font-bold bg-[#C59B27] text-slate-950">
                  2026-27 Open
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Coverflow Arc + 4-Tab Filter Navbar */}
      <AcademicsCoverflow courses={COURSES_DATA} />
    </div>
  );
}
