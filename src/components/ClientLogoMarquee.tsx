"use client";

import React from "react";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────────
   CLIENT LOGO MARQUEE — REFINED LIGHT THEME INFINITE TICKER
   
   A minimal, compact horizontal marquee on Webzio's warm cream (#F4F3DC)
   background with enlarged logos and tight, seamless horizontal spacing.
   Positioned as a visual bridge between Client Stories Wall
   and the Contact CTA section.
   ───────────────────────────────────────────────────────────── */

interface ClientLogo {
  name: string;
  src: string;
  heightClass: string;
  widthClass: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Adotzee",
    src: "/images/company/Adotzee.png",
    heightClass: "h-12 sm:h-16 md:h-20",
    widthClass: "w-32 sm:w-40 md:w-48",
  },
  {
    name: "Bio Drops",
    src: "/images/company/BioDropsLogo.png",
    heightClass: "h-9 sm:h-11 md:h-13",
    widthClass: "w-24 sm:w-30 md:w-36",
  },
  {
    name: "Biofix Systems",
    src: "/images/company/BiofixLogo.png",
    heightClass: "h-10 sm:h-12 md:h-16",
    widthClass: "w-32 sm:w-40 md:w-48",
  },
  {
    name: "Tidy Mimo",
    src: "/images/company/TidyMimoLogo.png",
    heightClass: "h-8 sm:h-10 md:h-12",
    widthClass: "w-28 sm:w-36 md:w-44",
  },
  {
    name: "Brainbay International",
    src: "/images/company/BrainbayLogo.png",
    heightClass: "h-14 sm:h-18 md:h-22",
    widthClass: "w-32 sm:w-40 md:w-48",
  },
  {
    name: "E Drops",
    src: "/images/company/EDropsLogo.png",
    heightClass: "h-8 sm:h-10 md:h-12",
    widthClass: "w-14 sm:w-16 md:w-20",
  },
  {
    name: "Bright Electrical",
    src: "/images/company/BrightLogo.png",
    heightClass: "h-12 sm:h-14 md:h-18",
    widthClass: "w-28 sm:w-36 md:w-44",
  },
  {
    name: "Close Communications",
    src: "/images/company/CloseCommunicationsLogo.png",
    heightClass: "h-14 sm:h-18 md:h-22",
    widthClass: "w-36 sm:w-44 md:w-56",
  },
  {
    name: "Code7 Academy",
    src: "/images/company/Code7Logo.png",
    heightClass: "h-12 sm:h-14 md:h-18",
    widthClass: "w-32 sm:w-40 md:w-48",
  },
  {
    name: "Ramzi Green",
    src: "/images/company/RamziGreenLogo.png",
    heightClass: "h-12 sm:h-15 md:h-18",
    widthClass: "w-28 sm:w-36 md:w-44",
  },
  {
    name: "Essar Enterprises",
    src: "/images/company/EssarLogo.png",
    heightClass: "h-10 sm:h-13 md:h-16",
    widthClass: "w-36 sm:w-44 md:w-56",
  },
  {
    name: "Gongothri",
    src: "/images/company/GongothriLogo.png",
    heightClass: "h-14 sm:h-16 md:h-20",
    widthClass: "w-28 sm:w-36 md:w-44",
  },
];

export default function ClientLogoMarquee() {
  return (
    <div
      className="relative w-full bg-[#F4F3DC] py-5 sm:py-7 md:py-8 overflow-hidden border-t border-b border-[#2D151F]/15 select-none"
      aria-label="Client company logos"
    >
      <style>{`
        @keyframes marqueeScrollLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeScrollLeft 40s linear infinite;
        }
        .animate-marquee-left:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left {
            animation: none;
          }
        }
      `}</style>

      {/* Left Edge Subtle Fade Mask on Cream */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-36 bg-gradient-to-r from-[#F4F3DC] via-[#F4F3DC]/80 to-transparent z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Right Edge Subtle Fade Mask on Cream */}
      <div
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-36 bg-gradient-to-l from-[#F4F3DC] via-[#F4F3DC]/80 to-transparent z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Infinite Seamless Moving Track */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-left items-center">
          {/* First Sequence */}
          <div className="bg-[#F4F3DC] flex items-center gap-3 sm:gap-5 md:gap-8 px-2 sm:px-3 md:px-4 shrink-0">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={`logo-1-${idx}`}
                className={`relative ${logo.heightClass} ${logo.widthClass} bg-[#F4F3DC] flex items-center justify-center transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-105 shrink-0`}
              >
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={220}
                  height={110}
                  style={{ width: "auto", height: "auto" }}
                  className="max-h-full max-w-full object-contain filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                  priority={idx < 4}
                />
              </div>
            ))}
          </div>

          {/* Duplicated Sequence for Seamless Infinite Loop */}
          <div className="flex items-center gap-3 sm:gap-5 md:gap-8 px-2 sm:px-3 md:px-4 shrink-0" aria-hidden="true">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={`logo-2-${idx}`}
                className={`relative ${logo.heightClass} ${logo.widthClass} flex items-center justify-center transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-105 shrink-0`}
              >
                <Image
                  src={logo.src}
                  alt=""
                  width={220}
                  height={110}
                  style={{ width: "auto", height: "auto" }}
                  className="max-h-full max-w-full object-contain filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
