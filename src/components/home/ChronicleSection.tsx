"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FolderOpen } from "lucide-react";

interface FestivalMilestone {
  id: string;
  year: string;
  category: string;
  badgeLabel: string;
  title: string;
  description: string;
  image: string;
  gradient: string;
  href: string;
}

const CHRONICLES_DATA: FestivalMilestone[] = [
  {
    id: "spark-2025",
    year: "2025-26",
    category: "Innovation Symposia",
    badgeLabel: "SPARK 2026",
    title: "SPARK Innovation Festival Grand Finale",
    description:
      "Our flagship annual inter-collegiate technology & business model forum. Undergraduates present working prototypes in AI algorithms, sustainable agriculture, and solar clean-tech.",
    image: "/images/campus/computer-lab.png",
    gradient: "from-[#021B4E] via-[#0334A0] to-[#011236]",
    href: "/events",
  },
  {
    id: "thal-sainik",
    year: "2025-26",
    category: "National NCC Honors",
    badgeLabel: "NCC HONORS",
    title: "Cadet Selection for Prestigious Thal Sainik Camp",
    description:
      "Following rigorous multi-stage state conditioning trials, KR College NCC cadets achieved selection to represent the Directorate in national competition drills and marksmanship.",
    image: "/images/campus/campus-hero.png",
    gradient: "from-[#011236] via-[#022878] to-[#0334A0]",
    href: "/clubs/ncc",
  },
  {
    id: "shinawatra-mou",
    year: "2025-26",
    category: "Global Alliance",
    badgeLabel: "THAILAND MOU",
    title: "Shinawatra University, Thailand Bilateral MoU",
    description:
      "Signed in Pathum Thani, Thailand during ICIRI 2026. Establishes cross-border research collaboration, international faculty exchanges, and student semester mobility.",
    image: "/images/events/thailand-mou-iciri.jpg",
    gradient: "from-[#021B4E] via-[#011A50] to-[#C59B27]",
    href: "/events/thailand-mou",
  },
  {
    id: "placement-drive",
    year: "2025-26",
    category: "Placement Milestone",
    badgeLabel: "100% PLACED",
    title: "Inaugural Batch 100% Placement Achievement",
    description:
      "All 18 graduating applicants received verifiable offer letters totaling 70+ placement confirmations across 7 leading corporate firms in tech, logistics, and retail banking.",
    image: "/images/campus/computer-lab.png",
    gradient: "from-[#0334A0] via-[#021B4E] to-[#F5B83D]",
    href: "/#placements",
  },
  {
    id: "srivilliputhur-meet",
    year: "2024-25",
    category: "Athletics Championship",
    badgeLabel: "ATHLETICS",
    title: "Srivilliputhur Athletic Meet Overall Championship",
    description:
      "College athletes dominated regional track and field meets, bagging multiple gold and silver trophies across 100m sprint, 400m relay, and long jump divisions.",
    image: "/images/about/campus.jpg",
    gradient: "from-[#0F4C3A] via-[#021B4E] to-[#011236]",
    href: "/clubs/sports-club",
  },
  {
    id: "airport-visit",
    year: "2024-25",
    category: "Aviation Management",
    badgeLabel: "AVIATION TOUR",
    title: "Madurai Airport Operational Training Immersion",
    description:
      "BBA Aviation scholars received direct field insight into passenger ticketing terminals, cargo air logistics, and security protocol systems from airport officials.",
    image: "/images/campus/campus-hero.png",
    gradient: "from-[#1A4FBF] via-[#021B4E] to-[#0334A0]",
    href: "/events/lkp-aviation",
  },
  {
    id: "decathlon-visit",
    year: "2024-25",
    category: "Industrial Immersion",
    badgeLabel: "SUPPLY CHAIN",
    title: "Decathlon Global Supply Chain Immersion",
    description:
      "Interactive industrial immersion analyzing inventory software architecture, barcode logistics integration, warehouse supply chain automation, and retail management flow.",
    image: "/images/about/skills.jpg",
    gradient: "from-[#022B85] via-[#0334A0] to-[#021B4E]",
    href: "/events",
  },
  {
    id: "trust-foundation",
    year: "2022-23",
    category: "Foundation Milestone",
    badgeLabel: "ESTD 2023",
    title: "Establishment & University Affiliation Clearance",
    description:
      "KR Educational and Charitable Trust laid the foundation for KR Arts And Science College in P. Thambipatti, securing official affiliation under Madurai Kamaraj University.",
    image: "/images/campus/kr_campus.png",
    gradient: "from-[#C59B27] via-[#8B6914] to-[#021B4E]",
    href: "/#about",
  },
];

const YEAR_FILTERS = [
  { key: "all", label: "All Chronicles" },
  { key: "2025-26", label: "2025-26" },
  { key: "2024-25", label: "2024-25" },
  { key: "2022-23", label: "2022-23" },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function ChronicleSection() {
  const router = useRouter();
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isFolderInteractive, setIsFolderInteractive] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const folderRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const progressRef = useRef<number>(0);

  const filteredChronicles = (
    selectedYear === "all"
      ? CHRONICLES_DATA
      : CHRONICLES_DATA.filter((item) => item.year === selectedYear)
  ).slice(0, 6);

  const activeCard =
    filteredChronicles.find((item) => item.id === hoveredId) ?? null;

  const applyScrollTransforms = useCallback(
    (rawProgress: number) => {
      const stageEl = stageRef.current;
      if (!stageEl) return;

      const stageRect = stageEl.getBoundingClientRect();
      const stageW = stageRect.width;
      const stageH = stageRect.height;
      if (stageW === 0 || stageH === 0) return;

      const isCompact = stageW < 1024;

      const tCascade = easeInOutCubic(
        Math.min(1, Math.max(0, rawProgress / 0.4))
      );
      const tFolder = easeInOutCubic(
        Math.min(1, Math.max(0, (rawProgress - 0.4) / 0.42))
      );
      const tPanels = easeInOutCubic(
        Math.min(1, Math.max(0, (rawProgress - 0.56) / 0.24))
      );

      if (leftPanelRef.current) {
        gsap.set(leftPanelRef.current, {
          opacity: tPanels,
          y: lerp(24, 0, tPanels),
          pointerEvents: tPanels > 0.6 ? "auto" : "none",
        });
      }

      if (folderRef.current) {
        gsap.set(folderRef.current, {
          opacity: tPanels,
          scale: lerp(0.95, 1, tPanels),
          pointerEvents: tPanels > 0.6 ? "auto" : "none",
        });
      }

      const count = filteredChronicles.length;
      const fanRotations = [-11, -7, -3, 1.5, 5.5, 9.5];
      const cascadeRotations = [-2, -1, 0, 0, 1, 2];

      for (let i = 0; i < count; i++) {
        const cardEl = cardRefs.current[i];
        const slotEl = slotRefs.current[i];
        if (!cardEl || !slotEl) continue;

        const slotRect = slotEl.getBoundingClientRect();
        const cardW = slotRect.width || 160;
        const cardH = slotRect.height || 140;

        // Target 3: Exact grid slot inside the folder
        const x3 = slotRect.left - stageRect.left;
        const y3 = slotRect.top - stageRect.top;

        // Target 1: Center fanned stack
        const centerX = stageW * 0.5 - cardW * 0.5;
        const centerY = stageH * 0.5 - cardH * 0.5;
        const mid = (count - 1) / 2;
        const fanSpreadX = isCompact ? 8 : 14;
        const x1 = centerX + (i - mid) * fanSpreadX;
        const y1 = centerY + Math.abs(i - mid) * 3 - (count - 1 - i) * 3;
        const r1 = fanRotations[i] ?? 0;

        // Target 2: Diagonal cascade from top-left to bottom-right
        const norm = count > 1 ? i / (count - 1) : 0.5;
        const x2 = stageW * 0.04 + norm * (stageW * 0.88 - cardW);
        const y2 = stageH * 0.06 + norm * (stageH * 0.86 - cardH);
        const r2 = cascadeRotations[i] ?? 0;

        let x: number;
        let y: number;
        let rot: number;
        let scale: number;

        if (rawProgress <= 0.4) {
          x = lerp(x1, x2, tCascade);
          y = lerp(y1, y2, tCascade);
          rot = lerp(r1, r2, tCascade);
          scale = lerp(isCompact ? 1.12 : 1.16, 1.05, tCascade);
        } else {
          x = lerp(x2, x3, tFolder);
          y = lerp(y2, y3, tFolder);
          rot = lerp(r2, 0, tFolder);
          scale = lerp(1.05, 1, tFolder);
        }

        gsap.set(cardEl, {
          x,
          y,
          width: cardW,
          height: cardH,
          rotation: rot,
          scale,
          zIndex: rawProgress < 0.72 ? 20 + i : 20,
        });
      }
    },
    [filteredChronicles.length]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!trackRef.current) return;

    applyScrollTransforms(progressRef.current);

    const trigger = ScrollTrigger.create({
      trigger: trackRef.current,
      start: "top top+=68",
      end: "bottom bottom",
      scrub: 0.45,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        applyScrollTransforms(self.progress);
        setIsFolderInteractive(self.progress >= 0.72);
      },
    });

    const handleResize = () => {
      applyScrollTransforms(progressRef.current);
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      trigger.kill();
    };
  }, [applyScrollTransforms]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      applyScrollTransforms(progressRef.current);
    });
    return () => cancelAnimationFrame(id);
  }, [selectedYear, applyScrollTransforms]);

  return (
    <section
      className="bg-[#FDFCF7] border-t border-slate-200/80 relative"
      id="chronicle"
      aria-label="SPARK Festival & Documented Campus Milestones"
    >
      {/* ALL DEVICES: 3-Stage Scroll-Driven Fan -> Cascade -> Folder Choreography */}
      <div
        ref={trackRef}
        className="relative h-[225vh] lg:h-[270vh]"
      >
        <div className="sticky top-[64px] lg:top-[72px] h-[calc(100vh-64px)] lg:h-[calc(100vh-72px)] w-full overflow-hidden flex items-center">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_75%_45%,rgba(2,27,78,0.06),transparent_60%)]" />

          <div
            ref={stageRef}
            className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-3 lg:py-0 lg:h-[540px] flex flex-col lg:flex-row items-stretch lg:items-center justify-center lg:justify-between gap-4 lg:gap-8"
          >
            {/* LEFT / TOP: Dynamic Milestone Story Panel */}
            <div
              ref={leftPanelRef}
              className="w-full lg:w-[40%] shrink-0 opacity-0 flex flex-col justify-center z-10"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#021B4E] text-[#FFD700] border border-[#C59B27]/50 text-[9.5px] sm:text-[10px] font-bold tracking-widest uppercase mb-2.5 lg:mb-5">
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>
                    {activeCard
                      ? `${activeCard.category} • ${activeCard.year}`
                      : "Annual Innovation Symposia • Milestones"}
                  </span>
                </div>

                <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#021B4E] tracking-tight leading-[1.12] lg:min-h-[84px]">
                  {activeCard
                    ? activeCard.title
                    : "SPARK Festival & Documented Milestones"}
                </h2>

                <p className="mt-2 lg:mt-4 text-xs sm:text-sm xl:text-[15px] text-slate-600 leading-relaxed line-clamp-2 lg:line-clamp-none lg:min-h-[88px]">
                  {activeCard
                    ? activeCard.description
                    : "Every milestone holds a story. Hover or tap any card inside the folder to inspect its full details, academic year, and highlights."}
                </p>

                <div className="mt-3 lg:mt-6 flex items-center gap-3">
                  <Link
                    href={activeCard ? activeCard.href : "/chronicle"}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-tl-[12px] rounded-br-[12px] rounded-tr-none rounded-bl-none text-xs xl:text-sm font-bold text-[#FFD700] bg-[#021B4E] hover:bg-[#0334A0] border border-[#C59B27] transition-all duration-300 active:scale-[0.98]"
                  >
                    <span>
                      {activeCard
                        ? "Explore Milestone"
                        : "All Chronicles & Archives"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT / BOTTOM: Folder Container */}
            <div
              ref={folderRef}
              className="w-full lg:w-[57%] shrink-0 opacity-0 bg-[#0B1528] rounded-[20px] lg:rounded-[24px] border border-[#C59B27]/40 p-3 sm:p-4 shadow-2xl z-10"
            >
              {/* Folder Top Header Bar */}
              <div className="flex items-center justify-between gap-2 px-1 pb-2.5 sm:pb-3 flex-wrap">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <span className="hidden sm:inline text-xs font-bold tracking-wider uppercase text-slate-300">
                    Collect
                  </span>
                  <span className="hidden sm:inline text-slate-600">/</span>
                  <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
                    {YEAR_FILTERS.map((f) => {
                      const isActive = selectedYear === f.key;
                      return (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => {
                            setSelectedYear(f.key);
                            setHoveredId(null);
                          }}
                          className={`px-2 sm:px-2.5 py-1 rounded-full text-[9.5px] sm:text-[10px] font-bold transition-all cursor-pointer active:scale-95 ${
                            isActive
                              ? "bg-[#FFD700] text-[#021B4E]"
                              : "bg-white/10 text-slate-300 hover:bg-white/20"
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Link
                  href="/chronicle"
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-white text-[#021B4E] hover:bg-[#FFD700] text-[10px] sm:text-[11px] font-bold transition-colors shrink-0"
                >
                  <span>+ Archive</span>
                </Link>
              </div>

              {/* Folder Tab + Inner Body */}
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-[#050B18] text-[#FFD700] text-[10px] sm:text-[11px] font-bold tracking-wide px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-t-xl border-t border-x border-white/10">
                  <span>Campus Chronicles</span>
                </div>

                <div className="bg-[#050B18] rounded-b-2xl rounded-tr-2xl border border-white/10 p-2.5 sm:p-3.5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
                    {filteredChronicles.map((item, idx) => (
                      <div
                        key={`slot-${item.id}`}
                        ref={(el) => {
                          slotRefs.current[idx] = el;
                        }}
                        className="h-[105px] sm:h-[140px] lg:h-[185px] rounded-xl"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* FLOATING ANIMATED CARDS LAYER */}
            {filteredChronicles.map((item, idx) => {
              const isHovered = hoveredId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    if (isFolderInteractive) setHoveredId(item.id);
                  }}
                  onMouseLeave={() => {
                    if (isFolderInteractive) setHoveredId(null);
                  }}
                  onClick={(e) => {
                    if (!isFolderInteractive) {
                      e.preventDefault();
                      return;
                    }
                    // On touch devices: first tap previews story in top panel, second tap navigates
                    if (
                      typeof window !== "undefined" &&
                      window.matchMedia("(hover: none)").matches &&
                      hoveredId !== item.id
                    ) {
                      e.preventDefault();
                      setHoveredId(item.id);
                      return;
                    }
                    router.push(item.href);
                  }}
                  style={{ position: "absolute", top: 0, left: 0 }}
                  className={`group rounded-xl overflow-hidden bg-white border-2 transition-[border-color,box-shadow] duration-200 select-none active:scale-[0.97] ${
                    isHovered
                      ? "border-[#FFD700] shadow-[0_0_24px_rgba(255,215,0,0.35)]"
                      : "border-white/80 shadow-xl"
                  } ${isFolderInteractive ? "cursor-pointer" : "pointer-events-none"}`}
                >
                  <div className="relative w-full h-full bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 180px, 240px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021B4E]/95 via-[#021B4E]/25 to-black/30" />

                    <div className="relative z-10 flex items-center justify-between p-1.5 sm:p-2.5">
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-md text-[8px] sm:text-[9px] font-bold bg-[#021B4E]/90 text-[#FFD700] border border-[#FFD700]/50 uppercase tracking-wider truncate max-w-[70%]">
                        {item.badgeLabel}
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-mono font-bold text-white/90 bg-black/55 px-1 sm:px-1.5 py-0.5 rounded">
                        {item.year}
                      </span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-2 sm:p-2.5 z-10">
                      <h3 className="font-heading text-[10px] sm:text-xs font-bold text-white leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* STRATEGIC BILATERAL MOUS SECTION (1 x 2 Side-by-Side Layout, Compact) */}
      <div
        className="w-full max-w-[96vw] 2xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pb-16 pt-8 border-t border-slate-200/80"
        id="global"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 sm:w-12 h-[2px] bg-[#FFD700] rounded-full" />
          <span className="text-[11px] sm:text-xs font-bold tracking-widest text-black uppercase text-center">
            Strategic Bilateral MoUs &amp; Global Linkages
          </span>
          <span className="w-8 sm:w-12 h-[2px] bg-[#FFD700] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* Banner 1: Thailand MoU */}
          <div className="bg-white border-2 border-slate-200/90 hover:border-[#FFD700] rounded-tl-[20px] rounded-br-[20px] rounded-tr-none rounded-bl-none overflow-hidden transition-all duration-300 shadow-none flex flex-col sm:flex-row items-stretch relative group">
            <div className="w-full sm:w-[150px] lg:w-[165px] relative overflow-hidden bg-[#021B4E] border-b-2 sm:border-b-0 sm:border-r-2 border-[#FFD700] shrink-0 min-h-[140px] sm:min-h-0">
              <Image
                src="/images/events/thailand-mou-iciri.jpg"
                alt="Shinawatra University Thailand ICIRI 2026 MoU"
                fill
                sizes="(max-width: 640px) 100vw, 170px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021B4E]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-0 right-0 text-center">
                <span className="inline-block bg-[#021B4E]/95 px-2.5 py-0.5 rounded-tl-[5px] rounded-br-[5px] text-[9px] font-mono font-bold tracking-wider text-[#FFD700] border border-[#FFD700]/60 uppercase shadow-none">
                  MOU 2026
                </span>
              </div>
            </div>

            <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="px-2 py-0.5 rounded-tl-[5px] rounded-br-[5px] bg-[#FFD700] text-black font-bold text-[9px] uppercase tracking-wider">
                    NEW
                  </span>
                  <span className="px-2 py-0.5 rounded-tl-[5px] rounded-br-[5px] bg-[#021B4E] text-white font-bold text-[9px] uppercase tracking-wider">
                    INTERNATIONAL MOU
                  </span>
                </div>

                <h3 className="font-heading text-sm sm:text-base font-bold text-black tracking-tight leading-snug">
                  KR Arts &amp; Science Partners with{" "}
                  <span className="italic text-[#D4AF37]">
                    Shinawatra Univ, Thailand
                  </span>
                </h3>

                <p className="mt-1.5 text-xs text-black leading-relaxed line-clamp-2">
                  Bilateral treaty formalized at ICIRI 2026 opening cross-border
                  research collaboration, faculty exchange, and dual academic
                  progression.
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
                <Link
                  href="/events/thailand-mou"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-tl-[8px] rounded-br-[8px] rounded-tr-none rounded-bl-none text-xs font-bold text-[#FFD700] bg-[#021B4E] hover:bg-[#FBF2D4] hover:text-black border border-[#FFD700] transition-all duration-300 shadow-none"
                >
                  <span>Read Story &rarr;</span>
                </Link>
                <span className="text-[10px] font-medium text-slate-500">
                  Pathum Thani, Thailand
                </span>
              </div>
            </div>
          </div>

          {/* Banner 2: LKP Academy Aviation MoU */}
          <div className="bg-white border-2 border-slate-200/90 hover:border-[#FFD700] rounded-tl-[20px] rounded-br-[20px] rounded-tr-none rounded-bl-none overflow-hidden transition-all duration-300 shadow-none flex flex-col sm:flex-row items-stretch relative group">
            <div className="w-full sm:w-[150px] lg:w-[165px] relative overflow-hidden bg-[#021B4E] border-b-2 sm:border-b-0 sm:border-r-2 border-[#FFD700] shrink-0 min-h-[140px] sm:min-h-0">
              <Image
                src="/images/campus/campus-hero.png"
                alt="LKP Academy Aviation Strategic MoU"
                fill
                sizes="(max-width: 640px) 100vw, 170px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021B4E]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-0 right-0 text-center">
                <span className="inline-block bg-[#021B4E]/95 px-2.5 py-0.5 rounded-tl-[5px] rounded-br-[5px] text-[9px] font-mono font-bold tracking-wider text-[#FFD700] border border-[#FFD700]/60 uppercase shadow-none">
                  AVIATION 2026
                </span>
              </div>
            </div>

            <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="px-2 py-0.5 rounded-tl-[5px] rounded-br-[5px] bg-[#021B4E] text-[#FFD700] font-bold text-[9px] uppercase tracking-wider">
                    INDUSTRY LINKAGE
                  </span>
                  <span className="px-2 py-0.5 rounded-tl-[5px] rounded-br-[5px] bg-[#FBF2D4] text-black font-bold text-[9px] uppercase tracking-wider border border-[#FFD700]/60">
                    AIRPORT INTERNSHIPS
                  </span>
                </div>

                <h3 className="font-heading text-sm sm:text-base font-bold text-black tracking-tight leading-snug">
                  Strategic Academic MoU with{" "}
                  <span className="italic text-[#D4AF37]">
                    LKP Academy (Aviation)
                  </span>
                </h3>

                <p className="mt-1.5 text-xs text-black leading-relaxed line-clamp-2">
                  Direct airline ground operations immersion, live airport
                  terminal management training, and ticketing certifications for
                  BBA students.
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
                <Link
                  href="/events/lkp-aviation"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-tl-[8px] rounded-br-[8px] rounded-tr-none rounded-bl-none text-xs font-bold text-[#FFD700] bg-[#021B4E] hover:bg-[#FBF2D4] hover:text-black border border-[#FFD700] transition-all duration-300 shadow-none"
                >
                  <span>Read Story &rarr;</span>
                </Link>
                <span className="text-[10px] font-medium text-slate-500">
                  Madurai Airport Protocols
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
