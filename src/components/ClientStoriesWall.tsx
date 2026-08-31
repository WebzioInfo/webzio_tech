"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   WEBZIO ARCHITECTURAL EDITORIAL CLIENT GALLERY — APPLE KEYNOTE DETAIL VIEW
   
   Design Philosophy: Apple Keynote Presentation + Linear.app Transitions.
   Palette: Deep Maroon (#2D151F) background, Primary Text (#F4F3DC), Accent (#C0714A).
   
   Mobile Refinements (<768px):
   - Preserves 2-row horizontal timeline composition scaled proportionally for mobile.
   - Shows ONLY circular profile avatars along horizontal timeline lines (hides text labels on mobile).
   - Eliminates vertical card stacking and large whitespace gaps.
   - Desktop layout & interactions remain 100% untouched.
   ───────────────────────────────────────────────────────────── */

export interface ClientStory {
  id: string;
  clientName: string;
  industry: string;
  country: string;
  testimonial: string;
  personName: string;
  personRole: string;
  personAvatar: string;
}

// ─── 12 FEATURED WEBZIO CLIENT STORIES ───
export const FEATURED_STORIES: ClientStory[] = [
  {
    id: "ernad-beverages",
    clientName: "Ernad Beverages",
    industry: "Manufacturing",
    country: "UAE",
    testimonial: "Webzio digitized our complete 40-node bottling matrix. Sub-10ms response times changed our operational throughput forever.",
    personName: "Tarik Al-Mansoor",
    personRole: "VP of Operations",
    personAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "biofix-systems",
    clientName: "Biofix Systems",
    industry: "Biotech & Diagnostics",
    country: "United Kingdom",
    testimonial: "The clinical AI diagnostics pipeline designed by Webzio processes complex genetic sequencing data 14x faster with zero data drops.",
    personName: "Dr. Aris Thorne",
    personRole: "Chief Scientist",
    personAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "bright-electrical",
    clientName: "Bright Electrical",
    industry: "Industrial Energy",
    country: "India",
    testimonial: "Real-time telemetry and micro-grid monitoring allowed our regional power plants to cut peak transmission loss by 34%.",
    personName: "Rajesh Nair",
    personRole: "Lead Systems Engineer",
    personAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "flowzio-os",
    clientName: "Flowzio OS",
    industry: "SaaS Workflow",
    country: "Germany",
    testimonial: "From brand identity to core microservices, Webzio crafted an operating system experience that our users fall in love with daily.",
    personName: "Maximilian Weber",
    personRole: "Co-Founder & CTO",
    personAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "bill-aura-protocol",
    clientName: "Bill Aura Protocol",
    industry: "Fintech Infrastructure",
    country: "Singapore",
    testimonial: "Processing $2.4B in daily volume requires deterministic precision. Webzio delivered a zero-downtime, audited financial core.",
    personName: "Chen Wei",
    personRole: "VP of Engineering",
    personAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "gangothri-aqua",
    clientName: "Gangothri Aqua",
    industry: "AquaTech & Bottling",
    country: "India",
    testimonial: "Automating our water purification telemetry gave us 100% compliance auditing and instant real-time sensor anomaly alerts.",
    personName: "Sunder Gangothri",
    personRole: "Founder & MD",
    personAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "adotzee-logistics",
    clientName: "Adotzee Logistics",
    industry: "E-Commerce Freight",
    country: "USA",
    testimonial: "Webzio's spatial routing engine handles 18M route calculations daily without slowing down our global edge fulfillment network.",
    personName: "Sarah Jenkins",
    personRole: "Head of Product",
    personAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "biodrops-health",
    clientName: "Biodrops Health",
    industry: "Consumer HealthTech",
    country: "Canada",
    testimonial: "Webzio built our flagship iOS and Android diagnostic application with biometric sync that scaled seamlessly to 2M active users.",
    personName: "Elena Rostova",
    personRole: "Chief Product Officer",
    personAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "essar-enterprises",
    clientName: "Essar Enterprises",
    industry: "Supply Chain & Trade",
    country: "UAE",
    testimonial: "Our multi-country logistics portal consolidated 14 legacy freight partners into a single real-time glass cockpit engineered by Webzio.",
    personName: "Omar Al-Farooq",
    personRole: "Head of Global Supply",
    personAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "webzio-labs",
    clientName: "Webzio Internal R&D",
    industry: "Spatial AI & Neural",
    country: "Global",
    testimonial: "Our internal R&D operates as a hybrid skunkworks lab. Webzio's high-performance stack powers every experimental engine we ship to clients.",
    personName: "Antigravity Team",
    personRole: "Principal Architects",
    personAvatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "vertex-autonomous",
    clientName: "Vertex Autonomous",
    industry: "Robotics & Defense",
    country: "USA",
    testimonial: "Webzio engineered the distributed swarm consensus engine for 500+ autonomous robotic units with zero latency drift.",
    personName: "Marcus Sterling",
    personRole: "Director of Autonomous Systems",
    personAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "neura-cloud",
    clientName: "Neura Cloud",
    industry: "Cloud Infrastructure",
    country: "Japan",
    testimonial: "Webzio's edge orchestration layer allows our cloud cluster to serve 40M daily serverless invocations with ultra-low latency.",
    personName: "Aoi Takahashi",
    personRole: "Principal Cloud Architect",
    personAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  },
];

export default function ClientStoriesWall() {
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [hoveredStoryId, setHoveredStoryId] = useState<string | null>(null);
  const [, setIsUserInteracted] = useState(false);

  // Scroll-driven top curve morphing interpolation across full section journey
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Physical weight spring-smoothed scroll progress (continuous, weighted, zero jitter)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 18,
    mass: 0.1,
  });

  const curveY = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 0.95, 1.0],
    [260, 180, 100, 40, 0, 0]
  );
  const pathD = useTransform(
    curveY,
    (y) => `M 0 280 Q 720 ${y} 1440 280 L 1440 290 L 0 290 Z`
  );

  const highlightOpacity = useTransform(smoothProgress, [0, 0.25, 0.6, 0.9], [0, 0.6, 0.6, 0]);

  // Split into Asymmetrical Rows: Row 1 (7 Avatars), Row 2 (5 Avatars)
  const row1Stories = useMemo(() => FEATURED_STORIES.slice(0, 7), []);
  const row2Stories = useMemo(() => FEATURED_STORIES.slice(7, 12), []);

  const activeStory = useMemo(() => {
    if (!selectedStoryId) return null;
    return FEATURED_STORIES.find((s) => s.id === selectedStoryId) || null;
  }, [selectedStoryId]);

  const activeIndex = useMemo(() => {
    if (!selectedStoryId) return -1;
    return FEATURED_STORIES.findIndex((s) => s.id === selectedStoryId);
  }, [selectedStoryId]);

  const handleSelectStory = useCallback((id: string | null) => {
    setSelectedStoryId(id);
    setIsUserInteracted(true);
  }, []);

  const cycleStory = useCallback((direction: "next" | "prev") => {
    setIsUserInteracted(true);
    if (activeIndex === -1) {
      setSelectedStoryId(FEATURED_STORIES[0].id);
      return;
    }
    const total = FEATURED_STORIES.length;
    const nextIdx = direction === "next" ? (activeIndex + 1) % total : (activeIndex - 1 + total) % total;
    setSelectedStoryId(FEATURED_STORIES[nextIdx].id);
  }, [activeIndex]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background & Lenis scrolling when testimonial modal is active
  useEffect(() => {
    if (activeStory) {
      if (typeof window !== "undefined" && typeof (window as any).lenis?.stop === "function") {
        (window as any).lenis.stop();
      }
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      if (typeof window !== "undefined" && typeof (window as any).lenis?.start === "function") {
        (window as any).lenis.start();
      }
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      if (typeof window !== "undefined" && typeof (window as any).lenis?.start === "function") {
        (window as any).lenis.start();
      }
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [activeStory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSelectStory(null);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        cycleStory("next");
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        cycleStory("prev");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cycleStory, handleSelectStory]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-[#2D151F] text-[#F4F3DC] pt-10 sm:pt-16 md:pt-24 pb-6 sm:pb-52 md:pb-30 px-4 md:px-8 select-none"
    >
      {/* ─── SCROLL-DRIVEN ARCHITECTURAL OVERLAY CURVE ─── */}
      <div className="absolute top-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none -translate-y-[99.5%] z-20">
        <svg
          viewBox="0 0 1440 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32 sm:h-48 md:h-64 lg:h-72 block text-[#2D151F]"
          preserveAspectRatio="none"
        >
          <motion.path d={pathD} fill="currentColor" />
          <motion.path
            d={pathD}
            fill="none"
            stroke="rgba(244,243,220,0.22)"
            strokeWidth="1.5"
            style={{ opacity: highlightOpacity }}
          />
        </svg>
      </div>

      {/* ─── SUBTLE ATMOSPHERIC STAR DUST BACKGROUND ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(#F4F3DC 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />

      {/* ─── SECTION EDITORIAL HEADER ─── */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-3 sm:gap-4 mb-6 sm:mb-8 font-sans">
        <div className="flex items-center gap-3 text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#F4F3DC]/70 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
          <span>CLIENT EXPERIENCES</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-semibold tracking-tight text-[#F4F3DC] leading-[1.12]">
          What our clients say<br className="hidden sm:block" /> about working with Webzio
        </h2>

        <p className="text-sm sm:text-base md:text-[17px] text-[#F4F3DC]/75 max-w-[680px] font-normal leading-relaxed">
          Real experiences from businesses we&apos;ve helped build, launch, automate and grow through technology.
        </p>
      </div>

      {/* ─── SCALED HORIZONTAL GALLERY FOR ALL SCREEN SIZES (FLOATING AVATARS) ─── */}
      <div className="relative z-10 max-w-6xl mx-auto mt-6 sm:mt-8 md:mt-12 flex flex-col gap-4 sm:gap-5 items-center justify-center w-full">

        {/* ROW 1 (7 AVATARS) */}
        <div className="relative w-full flex items-center justify-center">
          <motion.div
            animate={{ y: [0, 1, 0] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            className="relative z-10 flex items-center justify-center gap-2 sm:gap-5 md:gap-8 w-full max-w-full px-1"
          >
            {row1Stories.map((story) => {
              const isSelected = selectedStoryId === story.id;
              const isHovered = hoveredStoryId === story.id;
              const isAnySelected = selectedStoryId !== null;

              return (
                <div key={story.id} className="relative group shrink-0">
                  <motion.button
                    onClick={() => handleSelectStory(isSelected ? null : story.id)}
                    onMouseEnter={() => {
                      setHoveredStoryId(story.id);
                      setIsUserInteracted(true);
                    }}
                    onMouseLeave={() => setHoveredStoryId(null)}
                    animate={{
                      scale: isSelected ? 1.28 : isHovered ? 1.12 : isAnySelected ? 0.9 : 1,
                      y: isSelected ? [-4, -8, -4] : isHovered ? -4 : 0,
                      opacity: isAnySelected && !isSelected ? 0.2 : 1,
                      filter: isAnySelected && !isSelected ? "grayscale(1) blur(2px)" : "grayscale(0) blur(0px)",
                    }}
                    transition={
                      isSelected
                        ? { y: { duration: 3, ease: "easeInOut", repeat: Infinity } }
                        : { type: "spring", stiffness: 240, damping: 22 }
                    }
                    className={`relative w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-300 shadow-md ${isSelected
                      ? "border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40 z-30"
                      : isHovered
                        ? "border-[#F4F3DC]/80 shadow-xl shadow-black/60 z-20"
                        : "border-[#F4F3DC]/30 shadow-lg shadow-black/40 z-10"
                      }`}
                  >
                    <Image
                      src={story.personAvatar}
                      alt={`${story.personName}, ${story.personRole} at ${story.clientName}`}
                      fill
                      className={`object-cover transition-all duration-500 ${isSelected || isHovered ? "grayscale-0" : "grayscale opacity-85"
                        }`}
                      sizes="(max-width: 768px) 40px, 80px"
                    />
                  </motion.button>

                  {/* HOVER TOOLTIP (DESKTOP) */}
                  <AnimatePresence>
                    {isHovered && !isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.9 }}
                        animate={{ opacity: 1, y: -8, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap bg-[#F4F3DC] text-[#2D151F] px-3.5 py-1.5 rounded-full shadow-2xl z-40 border border-[#2D151F]/10 hidden sm:flex items-center gap-2 font-sans"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                        <span className="text-xs font-semibold">{story.clientName}</span>
                        <span className="text-[10px] text-[#2D151F]/70 font-medium">({story.country})</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ROW 2 (5 AVATARS) */}
        <div className="relative w-full flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -1, 0] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
            className="relative z-10 flex items-center justify-center gap-2.5 sm:gap-5 md:gap-8 w-full max-w-full px-1"
          >
            {row2Stories.map((story) => {
              const isSelected = selectedStoryId === story.id;
              const isHovered = hoveredStoryId === story.id;
              const isAnySelected = selectedStoryId !== null;

              return (
                <div key={story.id} className="relative group shrink-0">
                  <motion.button
                    onClick={() => handleSelectStory(isSelected ? null : story.id)}
                    onMouseEnter={() => {
                      setHoveredStoryId(story.id);
                      setIsUserInteracted(true);
                    }}
                    onMouseLeave={() => setHoveredStoryId(null)}
                    animate={{
                      scale: isSelected ? 1.28 : isHovered ? 1.12 : isAnySelected ? 0.9 : 1,
                      y: isSelected ? [-4, -8, -4] : isHovered ? -4 : 0,
                      opacity: isAnySelected && !isSelected ? 0.2 : 1,
                      filter: isAnySelected && !isSelected ? "grayscale(1) blur(2px)" : "grayscale(0) blur(0px)",
                    }}
                    transition={
                      isSelected
                        ? { y: { duration: 3, ease: "easeInOut", repeat: Infinity } }
                        : { type: "spring", stiffness: 240, damping: 22 }
                    }
                    className={`relative w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-300 shadow-md ${isSelected
                      ? "border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40 z-30"
                      : isHovered
                        ? "border-[#F4F3DC]/80 shadow-xl shadow-black/60 z-20"
                        : "border-[#F4F3DC]/30 shadow-lg shadow-black/40 z-10"
                      }`}
                  >
                    <Image
                      src={story.personAvatar}
                      alt={`${story.personName}, ${story.personRole} at ${story.clientName}`}
                      fill
                      className={`object-cover transition-all duration-500 ${isSelected || isHovered ? "grayscale-0" : "grayscale opacity-85"
                        }`}
                      sizes="(max-width: 768px) 40px, 80px"
                    />
                  </motion.button>

                  {/* HOVER TOOLTIP (DESKTOP) */}
                  <AnimatePresence>
                    {isHovered && !isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.9 }}
                        animate={{ opacity: 1, y: -8, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap bg-[#F4F3DC] text-[#2D151F] px-3.5 py-1.5 rounded-full shadow-2xl z-40 border border-[#2D151F]/10 hidden sm:flex items-center gap-2 font-sans"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                        <span className="text-xs font-semibold">{story.clientName}</span>
                        <span className="text-[10px] text-[#2D151F]/70 font-medium">({story.country})</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>

      </div>

      {/* ─── DETAIL VIEW MODAL (PORTAL TO DOCUMENT.BODY) ─── */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeStory && (
              <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 select-none font-sans overflow-hidden">
                {/* BACKDROP BLUR & DARK MAROON VIGNETTE OVERLAY */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleSelectStory(null)}
                  onTouchMove={(e) => e.preventDefault()}
                  className="fixed inset-0 bg-[#2D151F]/85 backdrop-blur-[16px] cursor-pointer z-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at center, transparent 35%, rgba(45,21,31,0.95) 100%)`,
                  }}
                />

                {/* MODAL CONTENT CONTAINER */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 w-full max-w-[750px] max-h-[calc(100dvh-32px)] overflow-y-auto mx-auto text-center flex flex-col items-center gap-6 sm:gap-8 md:gap-10 p-6 sm:p-8 md:p-10 rounded-3xl bg-[#2D151F]/95 border border-[#F4F3DC]/15 shadow-2xl"
                >
                  {/* CLOSE BUTTON */}
                  <button
                    onClick={() => handleSelectStory(null)}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-[#F4F3DC]/10 text-[#F4F3DC] hover:bg-[#F4F3DC]/20 flex items-center justify-center transition-all cursor-pointer border border-[#F4F3DC]/20 z-20"
                    aria-label="Close testimonial"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  {/* 1. LARGE CENTERED PROFILE IMAGE */}
                  <div className="relative pt-2 sm:pt-4">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
                      className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-2 md:border-3 border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40 mx-auto"
                    >
                      <Image
                        src={activeStory.personAvatar}
                        alt={`${activeStory.personName}, ${activeStory.personRole} at ${activeStory.clientName}`}
                        fill
                        className="object-cover"
                        priority
                      />
                    </motion.div>
                  </div>

                  {/* 2. LARGE UNCONTAINED TESTIMONIAL QUOTE (INTER FONT) */}
                  <div className="max-w-[700px] mx-auto text-center px-2">
                    <blockquote className="text-xl sm:text-2xl md:text-3xl text-[#F4F3DC] font-medium leading-relaxed tracking-tight">
                      &ldquo;{activeStory.testimonial}&rdquo;
                    </blockquote>

                    <div className="mt-6 flex flex-col items-center gap-1">
                      <span className="text-sm sm:text-base font-semibold text-[#F4F3DC]">{activeStory.personName}</span>
                      <span className="text-xs sm:text-sm text-[#F4F3DC]/70 font-medium">
                        {activeStory.personRole} // {activeStory.clientName} ({activeStory.country})
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
