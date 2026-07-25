"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EditorialNav() {
  const pathname = usePathname();

  const links = [
    { label: "About", href: "/about" },
    { label: "Works", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Journal", href: "/#journal" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#111111]/10 px-6 sm:px-12 md:px-16 py-4 sm:py-5 flex items-center justify-between transition-all">
      {/* Left: Minimal Brand Wordmark */}
      <Link href="/" className="group flex items-center gap-3" aria-label="Webzio Studio Home">
        <span className="font-inter text-base font-bold tracking-tight text-[#111111] group-hover:opacity-70 transition-opacity">
          Webzio
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#555555] border border-[#111111]/20 px-1.5 py-0.5 rounded">
          Studio
        </span>
      </Link>

      {/* Center/Right: Editorial Navigation Links */}
      <nav className="flex items-center gap-6 sm:gap-8 font-inter text-xs font-medium tracking-wide text-[#555555]">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={`transition-colors duration-200 py-1 ${
                isActive
                  ? "text-[#111111] font-semibold border-b border-[#111111]"
                  : "hover:text-[#111111]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
