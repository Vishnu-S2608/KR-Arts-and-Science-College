"use client";

import { useState, useRef, useLayoutEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowRight } from "lucide-react";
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

const REST_TILTS = [-1.2, 1.1, -0.8, 1.3, -1.0, 0.9];

interface Props {
  courses: CourseDetail[];
}

export default function AcademicsFlipGrid({ courses }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);

  const filteredCourses = courses.filter((c) => matchesFilter(c, activeFilter));

  const handleFilterChange = (key: FilterKey) => {
    if (key === activeFilter) return;
    gsap.registerPlugin(Flip);
    if (gridRef.current) {
      const targets = gridRef.current.querySelectorAll(".course-flip-card");
      flipStateRef.current = Flip.getState(targets);
    }
    setActiveFilter(key);
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current || !gridRef.current) return;
    gsap.registerPlugin(Flip);

    const state = flipStateRef.current;
    flipStateRef.current = null;

    Flip.from(state, {
      targets: gridRef.current.querySelectorAll(".course-flip-card"),
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.035,
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.86, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.035, ease: "power2.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.86,
          duration: 0.3,
          ease: "power2.in",
        }),
    });
  }, [activeFilter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: x * 10,
      rotateX: -y * 10,
      rotateZ: 0,
      scale: 1.03,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>, idx: number) => {
    const restTilt = REST_TILTS[idx % REST_TILTS.length];
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      rotateZ: restTilt,
      scale: 1,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  return (
    <section className="py-8 sm:py-12 lg:py-14 bg-[#FDFCF7]">
      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Tab Filter Navbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-2.5 sm:px-4 shadow-sm">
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

          <span className="text-xs font-semibold text-slate-500 pr-2">
            Showing {filteredCourses.length} of {courses.length} Programmes
          </span>
        </div>

        {/* GSAP Flip Shuffle Grid with Magnetic 3D Tilt */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
        >
          {filteredCourses.map((course, idx) => {
            const restTilt = REST_TILTS[idx % REST_TILTS.length];
            return (
              <article
                key={course.slug}
                data-flip-id={course.slug}
                onMouseMove={handleMouseMove}
                onMouseLeave={(e) => handleMouseLeave(e, idx)}
                style={{ transform: `rotate(${restTilt}deg)` }}
                className="course-flip-card bg-white rounded-tl-[24px] rounded-br-[24px] rounded-tr-none rounded-bl-none border-2 border-slate-200/90 hover:border-[#C59B27] transition-colors duration-300 flex flex-col justify-between overflow-hidden group shadow-[0_12px_30px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_48px_rgba(2,27,78,0.16)] will-change-transform"
              >
                <div>
                  {/* Photo Banner with Zoom & Light Sweep */}
                  <Link
                    href={`/academics/${course.slug}`}
                    className="relative aspect-[16/10] w-full block overflow-hidden bg-slate-900"
                  >
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                      <span className="px-3 py-1 rounded-tl-[6px] rounded-br-[6px] text-[10px] font-bold bg-[#021B4E]/95 text-[#F5B83D] border border-[#C59B27]/50 uppercase tracking-wider backdrop-blur-sm">
                        {course.categoryLabel}
                      </span>
                      <span className="font-mono text-xl sm:text-2xl font-black text-white/95 drop-shadow select-none">
                        {course.number}
                      </span>
                    </div>

                    {/* Bottom Duration */}
                    <div className="absolute bottom-3.5 left-3.5 z-10 flex items-center gap-1.5 text-[11px] font-semibold text-slate-200 drop-shadow">
                      <span className="w-2 h-2 rounded-full bg-[#C59B27]" />
                      <span>{course.duration}</span>
                    </div>
                  </Link>

                  {/* Title & Department */}
                  <div className="p-6 sm:p-7">
                    <Link
                      href={`/academics/${course.slug}`}
                      className="block group-hover:text-[#0334A0] transition-colors"
                    >
                      <h2 className="font-heading text-xl font-bold text-[#021B4E] leading-snug">
                        {course.title}
                      </h2>
                    </Link>
                    <p className="mt-2 text-xs sm:text-sm text-[#C59B27] font-semibold">
                      {course.department}
                    </p>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 pt-4 sm:px-7 sm:pb-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <Link
                    href={`/academics/${course.slug}`}
                    className="text-xs sm:text-sm font-bold text-[#0334A0] hover:text-[#021B4E] inline-flex items-center gap-1.5 group/link"
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="w-4 h-4 text-[#C59B27] group-hover/link:translate-x-1 transition-transform duration-300" />
                  </Link>

                  <Link
                    href={`/apply?course=${encodeURIComponent(course.title)}`}
                    className="px-4 py-2 rounded-tl-[8px] rounded-br-[8px] text-xs font-bold text-[#F5B83D] bg-[#021B4E] hover:bg-[#FBF2D4] hover:text-[#021B4E] border border-[#C59B27] transition-all"
                  >
                    Apply Now
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
