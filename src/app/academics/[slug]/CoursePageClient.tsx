"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  GraduationCap,
  Plane,
  Cpu,
  BookOpen,
  BarChart3,
  CheckCircle2,
  Building2,
  Sparkles,
} from "lucide-react";
import type { CourseDetail } from "@/data/coursesData";

type StreamKey = "aviation" | "science" | "commerce" | "arts";

function getStreamKey(course: CourseDetail): StreamKey {
  if (course.slug === "aviation") return "aviation";
  if (course.category === "commerce") return "commerce";
  if (course.category === "humanities") return "arts";
  return "science";
}

interface StreamTheme {
  stream: StreamKey;
  label: string;
  pageBg: string;
  heroBg: string;
  accentText: string;
  accentBg: string;
  cardClass: string;
  badgeClass: string;
}

const STREAM_THEMES: Record<StreamKey, StreamTheme> = {
  aviation: {
    stream: "aviation",
    label: "Flight Operations & Aviation Manifest",
    pageBg: "bg-[#F0F6FC]",
    heroBg: "bg-gradient-to-br from-[#061A40] via-[#0B2D6B] to-[#04122E]",
    accentText: "text-sky-400",
    accentBg: "bg-sky-500",
    cardClass:
      "bg-white rounded-2xl border-2 border-sky-200/80 shadow-[0_10px_30px_rgba(14,165,233,0.08)]",
    badgeClass: "bg-sky-400 text-slate-950",
  },
  science: {
    stream: "science",
    label: "Technical & Laboratory Blueprint",
    pageBg: "bg-[#F4F7FB]",
    heroBg: "bg-gradient-to-br from-[#070E22] via-[#0F1F47] to-[#021B4E]",
    accentText: "text-[#FFD700]",
    accentBg: "bg-[#2563EB]",
    cardClass:
      "bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(2,27,78,0.06)]",
    badgeClass: "bg-[#FFD700] text-[#021B4E]",
  },
  commerce: {
    stream: "commerce",
    label: "Corporate & Financial Ledger",
    pageBg: "bg-[#F7F9F8]",
    heroBg: "bg-gradient-to-br from-[#06281E] via-[#0A3B2D] to-[#021B4E]",
    accentText: "text-[#F5B83D]",
    accentBg: "bg-emerald-700",
    cardClass:
      "bg-white rounded-none border-2 border-slate-200 shadow-xs",
    badgeClass: "bg-[#F5B83D] text-slate-950",
  },
  arts: {
    stream: "arts",
    label: "Literary & Archival Journal",
    pageBg: "bg-[#FAF6EE]",
    heroBg: "bg-gradient-to-br from-[#2B0918] via-[#471128] to-[#021B4E]",
    accentText: "text-amber-300",
    accentBg: "bg-amber-700",
    cardClass:
      "bg-[#FFFDF9] rounded-tl-[24px] rounded-br-[24px] border border-amber-200/90 shadow-sm",
    badgeClass: "bg-amber-300 text-slate-950",
  },
};

interface Props {
  course: CourseDetail;
  allCourses: CourseDetail[];
}

export default function CoursePageClient({ course, allCourses }: Props) {
  const stream = getStreamKey(course);
  const theme = STREAM_THEMES[stream];
  const [activeSemIdx, setActiveSemIdx] = useState<number>(0);

  const activeSemester = course.curriculum[activeSemIdx] ?? course.curriculum[0];
  const otherCourses = allCourses.filter((c) => c.slug !== course.slug).slice(0, 4);

  return (
    <div className={`min-h-screen ${theme.pageBg} text-slate-900 relative`}>
      {/* Blueprint grid background for Science stream */}
      {stream === "science" && (
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      )}

      {/* 1. Breadcrumbs */}
      <div className="bg-white/85 backdrop-blur-sm border-b border-slate-200/80 py-3.5 relative z-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#021B4E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/academics" className="hover:text-[#021B4E] transition-colors">
              Academic Programmes
            </Link>
            <span>/</span>
            <span className="text-[#021B4E] font-bold">{course.title}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
              {theme.label}
            </span>
            <Link
              href="/academics"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#021B4E] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Programmes</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Stream-Specific Hero */}
      <section className={`${theme.heroBg} text-white py-10 sm:py-14 relative overflow-hidden z-10`}>
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 ${theme.badgeClass}`}
                >
                  {stream === "aviation" && <Plane className="w-3 h-3" />}
                  {stream === "science" && <Cpu className="w-3 h-3" />}
                  {stream === "commerce" && <BarChart3 className="w-3 h-3" />}
                  {stream === "arts" && <BookOpen className="w-3 h-3" />}
                  <span>
                    {course.number} &bull; {course.categoryLabel}
                  </span>
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/10 border border-white/20">
                  {course.affiliation}
                </span>
              </div>

              <h1
                className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight ${
                  stream === "arts" ? "font-serif" : "font-heading"
                }`}
              >
                {course.title}
              </h1>

              <p className={`mt-2 text-sm sm:text-base font-semibold ${theme.accentText}`}>
                {course.department}
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {course.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#FFD700]" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold">
                  <GraduationCap className="w-3.5 h-3.5 text-[#FFD700]" />
                  {course.eligibility}
                </span>
                <Link
                  href={`/apply?course=${encodeURIComponent(course.title)}`}
                  className={`inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-transform hover:scale-105 ${theme.badgeClass}`}
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual Panel */}
            <div className="lg:col-span-5">
              {stream === "aviation" ? (
                /* Aviation Boarding Pass Card */
                <div className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-sky-200">
                  <div className="bg-sky-500 text-slate-950 px-5 py-2.5 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Plane className="w-4 h-4" />
                      BOARDING PASS &bull; BBA-AVN
                    </span>
                    <span>GATE {course.number}</span>
                  </div>
                  <div className="relative h-[180px] w-full bg-slate-900">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="420px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 border-t-2 border-dashed border-slate-300 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block">Origin</span>
                      <span className="font-mono font-bold text-[#021B4E]">10+2 HSC</span>
                    </div>
                    <Plane className="w-4 h-4 text-sky-500" />
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase block">Destination</span>
                      <span className="font-mono font-bold text-[#021B4E]">AVIATION MGMT</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-900">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    priority
                    sizes="480px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-bold">
                    <span className="text-white">{course.degree}</span>
                    <span className="font-mono text-[#FFD700]">{course.number}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10 relative z-10">
        {/* Vision Pull-Quote (Arts) or Overview + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className={`lg:col-span-7 p-6 sm:p-8 ${theme.cardClass}`}>
            <h2
              className={`text-2xl font-bold text-[#021B4E] mb-3 ${
                stream === "arts" ? "font-serif" : "font-heading"
              }`}
            >
              Programme Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              {course.overview}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.highlights.map((hl, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision & Mission Card */}
          <div className={`lg:col-span-5 p-6 sm:p-8 ${theme.cardClass}`}>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              <h3 className="font-heading text-lg font-bold text-[#021B4E]">
                Vision &amp; Mission
              </h3>
            </div>
            <blockquote
              className={`p-4 rounded-xl bg-slate-900 text-white text-xs sm:text-sm leading-relaxed mb-4 ${
                stream === "arts" ? "font-serif italic" : ""
              }`}
            >
              &ldquo;{course.vision}&rdquo;
            </blockquote>
            <ul className="space-y-2">
              {course.mission.map((m, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="font-mono font-bold text-[#021B4E]">0{i + 1}.</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. Curriculum Section (Stream-Adapted) */}
        <section className={`p-6 sm:p-8 ${theme.cardClass}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C59B27]">
                {stream === "commerce"
                  ? "Academic Credit Ledger"
                  : stream === "aviation"
                  ? "6-Stage Flight Curriculum"
                  : "Madurai Kamaraj University Syllabus"}
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#021B4E]">
                6-Semester Curriculum
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {course.curriculum.map((sem, idx) => (
                <button
                  key={sem.semNumber}
                  type="button"
                  onClick={() => setActiveSemIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    idx === activeSemIdx
                      ? "bg-[#021B4E] text-[#FFD700]"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {sem.title}
                </button>
              ))}
            </div>
          </div>

          {stream === "commerce" && activeSemester ? (
            /* Commerce: Structured Financial Ledger Table */
            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#06281E] text-[#F5B83D] font-mono uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Code</th>
                    <th className="py-3 px-4">Subject Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-right">Credits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {activeSemester.courses.map((subj) => (
                    <tr key={subj.code} className="hover:bg-emerald-50/40">
                      <td className="py-3 px-4 font-mono font-bold text-[#021B4E]">
                        {subj.code}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {subj.title}
                      </td>
                      <td className="py-3 px-4 text-slate-500">{subj.type}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-emerald-800">
                        {subj.credits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            activeSemester && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeSemester.courses.map((subj) => (
                  <div
                    key={subj.code}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      stream === "science"
                        ? "bg-[#070E22] text-white border-slate-800"
                        : "bg-slate-50 text-slate-900 border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                            stream === "science"
                              ? "bg-[#FFD700] text-[#021B4E]"
                              : "bg-[#021B4E] text-[#FFD700]"
                          }`}
                        >
                          {subj.code}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            stream === "science" ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          {subj.type}
                        </span>
                      </div>
                      <h3 className="font-heading text-sm font-bold leading-snug">
                        {subj.title}
                      </h3>
                    </div>
                    <span className="font-mono text-sm font-extrabold shrink-0">
                      {subj.credits} Cr
                    </span>
                  </div>
                ))}
              </div>
            )
          )}
        </section>

        {/* 5. Laboratories & Careers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className={`lg:col-span-6 p-6 sm:p-8 ${theme.cardClass}`}>
            <h2 className="font-heading text-xl font-bold text-[#021B4E] mb-4">
              Laboratories &amp; Practical Infrastructure
            </h2>
            <div className="space-y-4">
              {course.laboratories.map((lab, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-heading text-sm font-bold text-[#021B4E]">{lab.name}</h3>
                  <p className="text-xs text-slate-600 mt-1">{lab.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {lab.equipment.map((eq, j) => (
                      <span
                        key={j}
                        className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-700"
                      >
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-6 p-6 sm:p-8 ${theme.cardClass} flex flex-col justify-between`}>
            <div>
              <h2 className="font-heading text-xl font-bold text-[#021B4E] mb-4">
                Career Roles &amp; Recruiters
              </h2>
              <div className="space-y-3 mb-6">
                {course.careerRoles.map((c, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="font-heading text-sm font-bold text-[#021B4E]">{c.role}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {course.recruiters.length > 0 && (
              <div className="pt-4 border-t border-slate-200">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  <Building2 className="w-3.5 h-3.5 text-[#C59B27]" />
                  Industry Recruiters
                </span>
                <div className="flex flex-wrap gap-2">
                  {course.recruiters.map((r, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-[#021B4E]/5 border border-[#021B4E]/15 text-xs font-bold text-[#021B4E]"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 6. Other Programmes */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-[#021B4E]">
              Explore Other Programmes
            </h2>
            <Link
              href="/academics"
              className="text-xs font-bold text-[#0334A0] hover:underline inline-flex items-center gap-1"
            >
              <span>All 11 Programmes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherCourses.map((other) => (
              <Link
                key={other.slug}
                href={`/academics/${other.slug}`}
                className={`p-4 transition-transform hover:-translate-y-1 ${theme.cardClass}`}
              >
                <span className="text-[10px] font-mono font-bold text-[#C59B27]">
                  {other.number} &bull; {other.categoryLabel}
                </span>
                <h3 className="font-heading text-sm font-bold text-[#021B4E] mt-1 line-clamp-2">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
