"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, GraduationCap, ChevronUp, ChevronDown, CheckCircle2 } from "lucide-react";
import type { CourseDetail } from "@/data/coursesData";

type FilterKey = "all" | "arts" | "science" | "aviation" | "commerce";

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Programmes" },
  { key: "arts", label: "Arts" },
  { key: "science", label: "Science" },
  { key: "aviation", label: "Aviation" },
  { key: "commerce", label: "Commerce" },
];

function matchesFilter(course: CourseDetail, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "aviation") return course.slug === "aviation";
  if (filter === "commerce")
    return course.category === "commerce" && course.slug !== "aviation";
  if (filter === "arts") return course.category === "humanities";
  if (filter === "science")
    return course.category === "science" || course.category === "tech";
  return true;
}

interface Props {
  courses: CourseDetail[];
}

export default function AcademicsDeckInspector({ courses }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const filteredCourses = courses.filter((c) => matchesFilter(c, activeFilter));
  const safeIndex = Math.min(activeIndex, Math.max(0, filteredCourses.length - 1));
  const activeCourse = filteredCourses[safeIndex] ?? courses[0];

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    setActiveIndex(0);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredCourses.length - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev < filteredCourses.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-[#FDFCF7] min-h-[78vh]">
      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Tab Filter Navbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-2.5 sm:px-4 shadow-sm">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {FILTER_TABS.map((tab) => {
              const count = courses.filter((c) => matchesFilter(c, tab.key)).length;
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? "bg-[#021B4E] text-[#FFD700] shadow-md"
                      : "text-slate-600 hover:text-[#021B4E] hover:bg-slate-100"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                      isActive
                        ? "bg-[#FFD700]/20 text-[#FFD700]"
                        : "bg-slate-200/80 text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pr-1">
            <span className="text-xs font-semibold text-slate-500">
              Hover or click a card in the deck
            </span>
            {filteredCourses.length > 1 && (
              <div className="flex items-center gap-1 ml-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous course"
                  className="w-8 h-8 rounded-lg border border-slate-200 hover:border-[#C59B27] bg-white hover:bg-[#FAF8F2] text-[#021B4E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next course"
                  className="w-8 h-8 rounded-lg border border-slate-200 hover:border-[#C59B27] bg-white hover:bg-[#FAF8F2] text-[#021B4E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Split Layout: Fanned Deck (Left) + Live Course Inspector (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Fanned Overlapping Course Deck */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#0B1528] rounded-[24px] border border-[#C59B27]/40 p-4 sm:p-5 shadow-xl">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFD700]">
                  Programme Deck ({filteredCourses.length})
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {activeCourse.number} / {String(filteredCourses.length).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-2">
                {filteredCourses.map((course, idx) => {
                  const isActive = idx === safeIndex;
                  const distance = Math.abs(idx - safeIndex);
                  const fanTilt = isActive ? 0 : idx % 2 === 0 ? -0.8 : 0.8;

                  return (
                    <button
                      key={course.slug}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      style={{
                        transform: isActive
                          ? "translateX(8px) scale(1.02) rotate(0deg)"
                          : `translateX(0px) scale(${Math.max(0.96, 1 - distance * 0.008)}) rotate(${fanTilt}deg)`,
                      }}
                      className={`w-full text-left rounded-xl p-2.5 border transition-all duration-300 cursor-pointer flex items-center gap-3.5 ${
                        isActive
                          ? "bg-white border-[#FFD700] shadow-[0_12px_28px_rgba(255,215,0,0.22)]"
                          : "bg-white/[0.06] hover:bg-white/[0.12] border-white/10 text-white"
                      }`}
                    >
                      <div className="relative w-14 h-12 rounded-lg overflow-hidden shrink-0 border border-white/15 bg-slate-900">
                        <Image
                          src={course.image}
                          alt={course.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                              isActive
                                ? "bg-[#021B4E] text-[#FFD700]"
                                : "bg-white/10 text-[#FFD700]"
                            }`}
                          >
                            {course.number}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider truncate ${
                              isActive ? "text-[#C59B27]" : "text-slate-300"
                            }`}
                          >
                            {course.categoryLabel}
                          </span>
                        </div>

                        <h3
                          className={`font-heading text-sm font-bold truncate mt-0.5 ${
                            isActive ? "text-[#021B4E]" : "text-white"
                          }`}
                        >
                          {course.title}
                        </h3>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "text-[#021B4E] translate-x-0.5"
                            : "text-slate-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Live Course Preview Inspector */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            {activeCourse && (
              <div
                key={activeCourse.slug}
                className="bg-white rounded-[24px] border-2 border-slate-200/90 overflow-hidden shadow-[0_18px_45px_rgba(2,27,78,0.1)] transition-all duration-300"
              >
                {/* Hero Image */}
                <div className="relative h-[240px] sm:h-[290px] w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={activeCourse.image}
                    alt={activeCourse.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021B4E] via-[#021B4E]/35 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-tl-[8px] rounded-br-[8px] text-[10px] font-bold bg-[#021B4E]/95 text-[#FFD700] border border-[#C59B27]/60 uppercase tracking-wider">
                      {activeCourse.categoryLabel}
                    </span>
                    <span className="font-mono text-2xl font-black text-white/95 drop-shadow">
                      {activeCourse.number}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="text-xs font-semibold text-[#F5B83D] mb-1">
                      {activeCourse.department}
                    </p>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
                      {activeCourse.title}
                    </h2>
                  </div>
                </div>

                {/* Inspector Details */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F2] border border-slate-200 text-xs font-semibold text-[#021B4E]">
                      <Clock className="w-3.5 h-3.5 text-[#C59B27]" />
                      {activeCourse.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F2] border border-slate-200 text-xs font-semibold text-[#021B4E]">
                      <GraduationCap className="w-3.5 h-3.5 text-[#C59B27]" />
                      {activeCourse.eligibility}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {activeCourse.overview}
                  </p>

                  {/* Key Career Outcomes */}
                  {activeCourse.careerRoles && activeCourse.careerRoles.length > 0 && (
                    <div className="mb-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2.5">
                        Career Pathways &amp; Opportunities
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeCourse.careerRoles.slice(0, 4).map((career, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/70"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                            <span className="truncate">{career.role}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/academics/${activeCourse.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-tl-[10px] rounded-br-[10px] text-xs sm:text-sm font-bold text-[#021B4E] bg-[#FAF8F2] hover:bg-[#FBF2D4] border border-slate-300 transition-colors"
                    >
                      <span>View Full Curriculum</span>
                      <ArrowRight className="w-4 h-4 text-[#C59B27]" />
                    </Link>

                    <Link
                      href={`/apply?course=${encodeURIComponent(activeCourse.title)}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-tl-[10px] rounded-br-[10px] text-xs sm:text-sm font-bold text-[#FFD700] bg-[#021B4E] hover:bg-[#0334A0] border border-[#C59B27] transition-colors"
                    >
                      <span>Apply Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
