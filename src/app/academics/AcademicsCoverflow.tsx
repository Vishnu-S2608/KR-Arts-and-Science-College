"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, GraduationCap, Clock } from "lucide-react";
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
  if (filter === "commerce") return course.category === "commerce" && course.slug !== "aviation";
  if (filter === "arts") return course.category === "humanities";
  if (filter === "science") return course.category === "science" || course.category === "tech";
  return true;
}

interface Props {
  courses: CourseDetail[];
}

export default function AcademicsCoverflow({ courses }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [stepX, setStepX] = useState<number>(215);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateStep = () => {
      const w = window.innerWidth;
      if (w < 640) setStepX(118);
      else if (w < 1024) setStepX(165);
      else setStepX(215);
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  const filteredCourses = courses.filter((c) => matchesFilter(c, activeFilter));
  const safeIndex = Math.min(activeIndex, Math.max(0, filteredCourses.length - 1));
  const activeCourse = filteredCourses[safeIndex] ?? courses[0];

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    const nextList = courses.filter((c) => matchesFilter(c, key));
    // Start centered on the middle card when switching tabs
    setActiveIndex(nextList.length > 2 ? Math.floor(nextList.length / 2) : 0);
  };

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredCourses.length - 1));
  }, [filteredCourses.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev < filteredCourses.length - 1 ? prev + 1 : 0));
  }, [filteredCourses.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  return (
    <section className="relative bg-[#FDFCF7] py-8 sm:py-12 overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(2,27,78,0.06),transparent_65%)]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 relative z-10">
        {/* 4-Tab Filter Navbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-2.5 sm:px-4 shadow-sm">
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

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-medium pr-2">
            <span>Use</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 text-[10px] font-mono text-slate-700">
              &larr;
            </kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 text-[10px] font-mono text-slate-700">
              &rarr;
            </kbd>
            <span>or click any card</span>
          </div>
        </div>

        {/* 3D Coverflow / Vinyl-Crate Arc Stage */}
        <div
          className="relative w-full h-[380px] sm:h-[430px] flex items-center justify-center select-none"
          style={{ perspective: "1400px" }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) < 35) return;
            if (dx < 0) goNext();
            else goPrev();
          }}
        >
          {/* Left / Right Navigation Arrows */}
          {filteredCourses.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous programme"
                className="absolute left-1 sm:left-4 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-[#021B4E] text-[#021B4E] hover:text-[#FFD700] border border-slate-200 hover:border-[#C59B27] shadow-lg flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next programme"
                className="absolute right-1 sm:right-4 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-[#021B4E] text-[#021B4E] hover:text-[#FFD700] border border-slate-200 hover:border-[#C59B27] shadow-lg flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* 3D Arc Cards */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {filteredCourses.map((course, idx) => {
              const offset = idx - safeIndex;
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 3;

              const translateX = offset * stepX;
              const translateZ = isCenter ? 70 : -absOffset * 115;
              const rotateY = Math.max(-48, Math.min(48, offset * -26));
              const scale = isCenter ? 1 : Math.max(0.68, 1 - absOffset * 0.12);
              const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.35, 1 - absOffset * 0.22);

              return (
                <div
                  key={course.slug}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex: 30 - absOffset,
                    opacity,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className={`absolute w-[265px] sm:w-[320px] h-[340px] sm:h-[385px] rounded-[22px] overflow-hidden bg-white border-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCenter
                      ? "border-[#C59B27] shadow-[0_28px_60px_rgba(2,27,78,0.28)] cursor-default"
                      : "border-slate-200/90 shadow-[0_14px_32px_rgba(15,23,42,0.14)] cursor-pointer hover:border-[#C59B27]/70"
                  }`}
                >
                  {/* Card Photo */}
                  <div className="relative w-full h-[58%] bg-slate-900 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="340px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg text-[9.5px] font-bold bg-[#021B4E]/95 text-[#FFD700] border border-[#C59B27]/50 uppercase tracking-wider">
                        {course.categoryLabel}
                      </span>
                      <span className="font-mono text-lg font-black text-white/95 drop-shadow">
                        {course.number}
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-[10.5px] font-semibold text-white/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700]" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 h-[42%] flex flex-col justify-between bg-white">
                    <div>
                      <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#021B4E] leading-snug line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-[11px] font-semibold text-[#C59B27] line-clamp-1">
                        {course.department}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      {isCenter ? (
                        <Link
                          href={`/academics/${course.slug}`}
                          className="text-xs font-bold text-[#0334A0] hover:text-[#021B4E] inline-flex items-center gap-1"
                        >
                          <span>View Curriculum</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C59B27]" />
                        </Link>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-400">
                          Click to focus
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        UG DEGREE
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Jump Index Pills */}
        {filteredCourses.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 mt-4 flex-wrap">
            {filteredCourses.map((c, idx) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                title={c.title}
                className={`h-7 px-2.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer ${
                  idx === safeIndex
                    ? "bg-[#021B4E] text-[#FFD700] scale-105 shadow-sm"
                    : "bg-white text-slate-500 border border-slate-200 hover:border-[#C59B27]"
                }`}
              >
                {c.number}
              </button>
            ))}
          </div>
        )}

        {/* Active Course Spotlight Panel */}
        {activeCourse && (
          <div className="mt-8 max-w-4xl mx-auto bg-white rounded-2xl border-2 border-slate-200/90 p-5 sm:p-7 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#021B4E] text-[#FFD700] text-[10px] font-bold uppercase tracking-wider">
                  {activeCourse.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#C59B27]" />
                  {activeCourse.duration}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <GraduationCap className="w-3.5 h-3.5 text-[#C59B27]" />
                  {activeCourse.eligibility}
                </span>
              </div>

              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#021B4E]">
                {activeCourse.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                {activeCourse.overview}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={`/academics/${activeCourse.slug}`}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#021B4E] bg-[#FAF8F2] hover:bg-[#FBF2D4] border border-slate-300 transition-colors inline-flex items-center gap-1.5"
              >
                <span>View Curriculum</span>
                <ArrowRight className="w-4 h-4 text-[#C59B27]" />
              </Link>
              <Link
                href={`/apply?course=${encodeURIComponent(activeCourse.title)}`}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#FFD700] bg-[#021B4E] hover:bg-[#0334A0] border border-[#C59B27] transition-colors"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
