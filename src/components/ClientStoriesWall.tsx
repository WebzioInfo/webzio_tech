"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   WEBZIO ARCHITECTURAL EDITORIAL CLIENT GALLERY — APPLE KEYNOTE DETAIL VIEW
   
   Design Philosophy: Apple Keynote Presentation + Linear.app Transitions.
   Palette: Deep Maroon (#2D151F) background, Primary Text (#F4F3DC), Accent (#C0714A).
   
   Strict Requirements:
   - ZERO popups, ZERO modal cards, ZERO boxes, ZERO metric grids, ZERO badges.
   - The entire page transforms into the detail view.
   - Expanded state consists ONLY of:
     1. Large centered profile image (130px, cream border, soft glow, float animation).
     2. Large uncontained testimonial quote (max-w-[700px], Playfair Display, italic).
   - Background blurs to 16px with dark maroon vignette overlay.
   - Unselected background avatars stay visible at 20% opacity, grayscale, and 2px blur.
   - 700ms cubic-bezier(0.22,1,0.36,1) luxury motion.
   - Reversible exit: Click anywhere outside OR press ESC.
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
  const [isUserInteracted, setIsUserInteracted] = useState(false);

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

  // 1. Continuous 0-100% curve morph progression (2.8x deeper architectural sweep)
  // viewBox: 0 0 1440 280
  // 0.0 -> Y=260 (almost flat top)
  // 0.25 -> Y=180 (slight organic bend)
  // 0.50 -> Y=100 (rich architectural curve)
  // 0.75 -> Y=40 (deep sweeping arc)
  // 0.95-1.0 -> Y=0 (2.8x deeper max architectural arc)
  const curveY = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 0.95, 1.0],
    [260, 180, 100, 40, 0, 0]
  );
  const pathD = useTransform(
    curveY,
    (y) => `M 0 280 Q 720 ${y} 1440 280 L 1440 290 L 0 290 Z`
  );

  // 2. Crest Highlight Stroke Opacity (glides softly during continuous transition)
  const highlightOpacity = useTransform(smoothProgress, [0, 0.25, 0.6, 0.9], [0, 0.6, 0.6, 0]);

  // Split into Asymmetrical Rows: Row 1 (7 Avatars), Row 2 (5 Avatars)
  const row1Stories = useMemo(() => FEATURED_STORIES.slice(0, 7), []);
  const row2Stories = useMemo(() => FEATURED_STORIES.slice(7, 12), []);

  // Active story object
  const activeStory = useMemo(() => {
    if (!selectedStoryId) return null;
    return FEATURED_STORIES.find((s) => s.id === selectedStoryId) || null;
  }, [selectedStoryId]);

  const activeIndex = useMemo(() => {
    if (!selectedStoryId) return -1;
    return FEATURED_STORIES.findIndex((s) => s.id === selectedStoryId);
  }, [selectedStoryId]);

  // Select story handler
  const handleSelectStory = useCallback((id: string | null) => {
    setSelectedStoryId(id);
    setIsUserInteracted(true);
  }, []);

  // Cycle stories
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

  // Global ESC Key Listener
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
      className="relative z-10 w-full min-h-screen bg-[#2D151F] text-[#F4F3DC] py-24 md:py-32 px-4 md:px-8 select-none"
    >
      {/* ─── SCROLL-DRIVEN ARCHITECTURAL OVERLAY CURVE (EXTENDS UPWARD OVER TECH STACK) ─── */}
      <div className="absolute top-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none -translate-y-[99.5%] z-20">
        <svg
          viewBox="0 0 1440 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32 sm:h-48 md:h-64 lg:h-72 block text-[#2D151F]"
          preserveAspectRatio="none"
        >
          {/* Main Filled Maroon Curve */}
          <motion.path d={pathD} fill="currentColor" />

          {/* Faint Crest Highlight Light Glide */}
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
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-4 mb-8">
        <div className="flex items-center gap-3 font-label-mono text-xs uppercase tracking-widest text-[#F4F3DC]/70">
          <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
          <span>ENGINEERING PARTNERSHIPS // VERIFIED OUTCOMES</span>
        </div>

        <h2
          className="text-4xl md:text-6xl font-bold tracking-tight text-[#F4F3DC]"
          style={{ fontFamily: "'Playfair Display', 'Canela', 'Ivy Mode', 'Instrument Serif', serif" }}
        >
          Engineering Partnerships Across Global Leaders
        </h2>

        <p className="text-base md:text-lg text-[#F4F3DC]/65 max-w-2xl font-light leading-relaxed">
          Select a partner to explore verified engineering case outcomes across bottling automation, diagnostics, smart grid OS, and fintech infrastructure.
        </p>
      </div>

      {/* ─── ARCHITECTURAL ASYMMETRICAL 2-ROW EDITORIAL GALLERY ─── */}
      <div className="relative z-10 max-w-6xl mx-auto mt-14 md:mt-16 flex flex-col gap-4 md:gap-5 items-center justify-center">

        {/* DESKTOP & TABLET: ASYMMETRICAL HORIZONTAL ROWS (TOP: 7, BOTTOM: 5) */}
        <div className="hidden sm:flex flex-col gap-4 md:gap-5 w-full items-center justify-center">
          
          {/* ROW 1 (7 AVATARS) */}
          <motion.div
            animate={{ y: [0, 1, 0] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            className="flex items-center justify-center gap-5 md:gap-8"
          >
            {row1Stories.map((story) => {
              const isSelected = selectedStoryId === story.id;
              const isHovered = hoveredStoryId === story.id;
              const isAnySelected = selectedStoryId !== null;

              return (
                <div key={story.id} className="relative group">
                  <motion.button
                    onClick={() => handleSelectStory(isSelected ? null : story.id)}
                    onMouseEnter={() => {
                      setHoveredStoryId(story.id);
                      setIsUserInteracted(true);
                    }}
                    onMouseLeave={() => setHoveredStoryId(null)}
                    animate={{
                      scale: isSelected ? 1.28 : isHovered ? 1.12 : isAnySelected ? 0.9 : 1,
                      y: isSelected ? [-6, -10, -6] : isHovered ? -4 : 0,
                      opacity: isAnySelected && !isSelected ? 0.2 : 1,
                      filter: isAnySelected && !isSelected ? "grayscale(1) blur(2px)" : "grayscale(0) blur(0px)",
                    }}
                    transition={
                      isSelected
                        ? { y: { duration: 3, ease: "easeInOut", repeat: Infinity } }
                        : { type: "spring", stiffness: 240, damping: 22 }
                    }
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? "border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40 z-30"
                        : isHovered
                        ? "border-[#F4F3DC]/70 shadow-xl shadow-black/50 z-20"
                        : "border-[#F4F3DC]/25 z-10"
                    }`}
                  >
                    <Image
                      src={story.personAvatar}
                      alt={story.clientName}
                      fill
                      className={`object-cover transition-all duration-500 ${
                        isSelected || isHovered ? "grayscale-0" : "grayscale opacity-80"
                      }`}
                      sizes="80px"
                    />
                  </motion.button>

                  {/* HOVER TOOLTIP */}
                  <AnimatePresence>
                    {isHovered && !isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.9 }}
                        animate={{ opacity: 1, y: -8, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap bg-[#F4F3DC] text-[#2D151F] px-3.5 py-1.5 rounded-full shadow-2xl z-40 border border-[#2D151F]/10 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                        <span className="text-xs font-bold font-sans">{story.clientName}</span>
                        <span className="text-[10px] text-[#2D151F]/70 font-mono">({story.country})</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* ROW 2 (5 AVATARS - INTENTIONALLY SHORTER & CENTERED) */}
          <motion.div
            animate={{ y: [0, -1, 0] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
            className="flex items-center justify-center gap-5 md:gap-8"
          >
            {row2Stories.map((story) => {
              const isSelected = selectedStoryId === story.id;
              const isHovered = hoveredStoryId === story.id;
              const isAnySelected = selectedStoryId !== null;

              return (
                <div key={story.id} className="relative group">
                  <motion.button
                    onClick={() => handleSelectStory(isSelected ? null : story.id)}
                    onMouseEnter={() => {
                      setHoveredStoryId(story.id);
                      setIsUserInteracted(true);
                    }}
                    onMouseLeave={() => setHoveredStoryId(null)}
                    animate={{
                      scale: isSelected ? 1.28 : isHovered ? 1.12 : isAnySelected ? 0.9 : 1,
                      y: isSelected ? [-6, -10, -6] : isHovered ? -4 : 0,
                      opacity: isAnySelected && !isSelected ? 0.2 : 1,
                      filter: isAnySelected && !isSelected ? "grayscale(1) blur(2px)" : "grayscale(0) blur(0px)",
                    }}
                    transition={
                      isSelected
                        ? { y: { duration: 3, ease: "easeInOut", repeat: Infinity } }
                        : { type: "spring", stiffness: 240, damping: 22 }
                    }
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? "border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40 z-30"
                        : isHovered
                        ? "border-[#F4F3DC]/70 shadow-xl shadow-black/50 z-20"
                        : "border-[#F4F3DC]/25 z-10"
                    }`}
                  >
                    <Image
                      src={story.personAvatar}
                      alt={story.clientName}
                      fill
                      className={`object-cover transition-all duration-500 ${
                        isSelected || isHovered ? "grayscale-0" : "grayscale opacity-80"
                      }`}
                      sizes="80px"
                    />
                  </motion.button>

                  {/* HOVER TOOLTIP */}
                  <AnimatePresence>
                    {isHovered && !isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.9 }}
                        animate={{ opacity: 1, y: -8, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap bg-[#F4F3DC] text-[#2D151F] px-3.5 py-1.5 rounded-full shadow-2xl z-40 border border-[#2D151F]/10 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                        <span className="text-xs font-bold font-sans">{story.clientName}</span>
                        <span className="text-[10px] text-[#2D151F]/70 font-mono">({story.country})</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* MOBILE RESPONSIVE SCROLLABLE RIBBON (< sm) */}
        <div className="block sm:hidden w-full overflow-x-auto no-scrollbar py-4">
          <div className="flex items-center gap-4 px-4 min-w-max">
            {FEATURED_STORIES.map((story) => {
              const isSelected = selectedStoryId === story.id;
              return (
                <button
                  key={story.id}
                  onClick={() => handleSelectStory(isSelected ? null : story.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "bg-[#F4F3DC] text-[#2D151F] font-bold shadow-lg"
                      : "bg-[#2D151F]/80 text-[#F4F3DC]/80 border border-[#F4F3DC]/20"
                  }`}
                >
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-current">
                    <Image
                      src={story.personAvatar}
                      alt={story.clientName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs font-medium">{story.clientName}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* ─── APPLE KEYNOTE DIRECT PAGE DETAIL VIEW (NO CONTAINERS / NO MODALS / NO BOXES) ─── */}
      <AnimatePresence>
        {activeStory && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-8 select-none">
            
            {/* BACKDROP BLUR & DARK MAROON VIGNETTE OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => handleSelectStory(null)}
              className="absolute inset-0 bg-[#2D151F]/80 backdrop-blur-[16px] cursor-pointer"
              style={{
                backgroundImage: `radial-gradient(circle at center, transparent 35%, rgba(45,21,31,0.92) 100%)`,
              }}
            />

            {/* UNCONTAINED FLOATING DETAIL CONTENT */}
            <div
              onClick={() => handleSelectStory(null)}
              className="relative z-10 w-full max-w-[750px] mx-auto text-center flex flex-col items-center gap-8 md:gap-10 cursor-pointer pt-6"
            >
              
              {/* 1. LARGE CENTERED PROFILE IMAGE (130PX, CREAM BORDER, SOFT GLOW) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.75, y: -15 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
                  className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-2 md:border-3 border-[#F4F3DC] shadow-2xl shadow-[#F4F3DC]/40"
                >
                  <Image
                    src={activeStory.personAvatar}
                    alt={activeStory.personName}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </motion.div>

              {/* 2. LARGE UNCONTAINED TESTIMONIAL QUOTE (FLOATING DIRECTLY ON PAGE) */}
              <motion.div
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="max-w-[700px] mx-auto text-center px-4"
              >
                <blockquote
                  className="text-2xl sm:text-3xl md:text-4xl text-[#F4F3DC] font-medium leading-relaxed italic tracking-tight"
                  style={{ fontFamily: "'Playfair Display', 'Canela', 'Cormorant Garamond', 'Instrument Serif', serif" }}
                >
                  "{activeStory.testimonial}"
                </blockquote>
              </motion.div>

            </div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
