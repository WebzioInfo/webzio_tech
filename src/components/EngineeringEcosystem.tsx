"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   WEBZIO ENGINEERING ECOSYSTEM — OPERATING SYSTEM MATRIX
   
   Design Philosophy: Apple, Linear, Framer, Stripe, Nothing, Raycast.
   Swiss Editorial Minimalism on Cream (#F2EEE4) & Deep Maroon (#2D151F).
   
   Features:
   - 31 Engineering Modules across Languages, Frontend, Backend, Database, Cloud, AI.
   - Interactive SVG Dependency Graph: Hovering a module lights up its real-world software architecture connections.
   - Sub-pixel breathing & spring-simulated magnetic cursor repulsion.
   - Monochrome icon state transitioning to official brand color on hover.
   - Seamless Framer Motion category morphing layout.
   ───────────────────────────────────────────────────────────── */

export type Category =
  | "ALL"
  | "LANGUAGES"
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "CLOUD"
  | "AI";

export interface TechModule {
  id: string;
  name: string;
  category: Category;
  brandColor: string;
  tagline: string;
  deps: string[]; // Dependency IDs to highlight on hover
  iconSvg: React.ReactNode;
}

// ─── SVG BRAND ICONS ───
const Icons = {
  python: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.008 2.753h5.815v.826H3.91S0 5.768 0 11.898c0 6.13 3.414 5.918 3.414 5.918h2.04v-2.88c0-3.303 2.827-3.417 2.827-3.417h5.707s2.68 0 2.68-2.616V3.328S17.18 0 11.914 0zM8.88 1.834a.972.972 0 110 1.944.972.972 0 010-1.944zM12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.008-2.753H11.98v-.826h8.113s3.91.467 3.91-5.663c0-6.13-3.414-5.918-3.414-5.918h-2.04v2.88c0 3.303-2.827 3.417-2.827 3.417h-5.707s-2.68 0-2.68 2.616v5.727S6.82 24 12.086 24zm3.034-1.834a.972.972 0 110-1.944.972.972 0 010 1.944z" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M0 0h24v24H0z" fill="none" />
      <path d="M3 3h18v18H3V3zm10.72 14.88c.6.98 1.44 1.6 2.72 1.6 1.14 0 1.88-.56 1.88-1.34 0-.94-.74-1.28-2.02-1.84l-.7-.3c-2.02-.86-3.36-1.94-3.36-4.24 0-2.5 1.92-4.1 4.8-4.1 2.08 0 3.5.76 4.42 2.38l-1.94 1.24c-.46-.82-1.08-1.18-2.38-1.18-1.02 0-1.66.46-1.66 1.16 0 .82.52 1.14 1.8 1.7l.7.3c2.4 1.04 3.66 2.06 3.66 4.38 0 2.82-2.16 4.38-5.32 4.38-2.66 0-4.48-1.14-5.46-2.92l2.06-1.34zM7.34 17.88c.42.74.88 1.2 1.7 1.2.8 0 1.3-.34 1.3-1.66V8.5h2.64v8.94c0 2.76-1.6 3.96-3.96 3.96-2.18 0-3.46-1.06-4.16-2.52l2.48-1.0z" />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M1.5 0h21A1.5 1.5 0 0124 1.5v21a1.5 1.5 0 01-1.5 1.5h-21A1.5 1.5 0 010 22.5v-21A1.5 1.5 0 011.5 0zM12 11.37h-2.13v9.08H7.29v-9.08H5.16V8.92H12v2.45zm8.9 4.34c0-2.13-1.13-3.1-3.66-3.8l-.58-.16c-.95-.27-1.42-.56-1.42-1.08 0-.5.44-.82 1.22-.82.97 0 1.59.4 1.94 1.16l2.12-1.18c-.7-1.47-1.99-2.26-4.06-2.26-2.4 0-3.92 1.22-3.92 3.16 0 1.99 1.15 2.92 3.52 3.57l.58.17c1.11.31 1.53.64 1.53 1.19 0 .61-.56.96-1.5.96-1.29 0-2-.53-2.38-1.52l-2.16 1.15c.74 1.77 2.22 2.65 4.54 2.65 2.62 0 4.2-1.25 4.2-3.23z" />
    </svg>
  ),
  sql: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 3C6.477 3 2 4.79 2 7v10c0 2.21 4.477 4 10 4s10-1.79 10-4V7c0-2.21-4.477-4-10-4zm0 2c4.86 0 8 1.44 8 2s-3.14 2-8 2-8-1.44-8-2 3.14-2 8-2zm0 6c4.86 0 8 1.44 8 2v1.5c-1.53.94-4.52 1.5-8 1.5s-6.47-.56-8-1.5V13c0-.56 3.14-2 8-2zm0 6c4.86 0 8 1.44 8 2v1.5c-1.53.94-4.52 1.5-8 1.5s-6.47-.56-8-1.5V19c0-.56 3.14-2 8-2z" />
    </svg>
  ),
  csharp: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M11.5 2C6.25 2 2 6.25 2 11.5S6.25 21 11.5 21c3.1 0 5.86-1.48 7.6-3.77l-1.85-1.42c-1.3 1.62-3.32 2.65-5.75 2.65-4.14 0-7.5-3.36-7.5-7.5s3.36-7.5 7.5-7.5c2.43 0 4.45 1.03 5.75 2.65l1.85-1.42C17.36 2.48 14.6 1 11.5 1zm8.25 6h1.25v2.25H23v1.25h-2v2.5h2v1.25h-2v2.25h-1.25v-2.25h-2.5v2.25h-1.25v-2.25h-2V13h2v-2.5h-2V9.25h2V7h1.25v2.25h2.5V7zm-2.5 3.5v2.5h2.5v-2.5h-2.5z" />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 9a3 3 0 100 6 3 3 0 000-6zm0-7C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm4.8 17.5l-6.2-8.8v8.8H9V6.5h2.2l5.8 8.3V6.5h1.6v11z" />
    </svg>
  ),
  astro: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M8.358 20.162c-1.186-1.07-1.532-3.041-.448-4.526 1.083-1.485 3.093-1.897 4.28-1.07 1.186 1.07 1.408 3.12.324 4.606-1.084 1.485-2.97 2.06-4.156.99zm8.563-12.78L13.792 2h-3.584L7.079 7.382l-5.02 9.771c-.714 1.39.06 3.11 1.576 3.498l16.287-4.195c1.393-.36 2.046-1.889 1.31-3.13l-4.311-5.944z" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  ),
  flutter: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M14.314 0L2.3 12 6.13 15.83 22 0h-7.686zM14.314 11.657l-6.13 6.13 6.13 6.13H22l-6.13-6.13L22 11.657h-7.686z" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 1.5l10.392 6v12L12 25.5 1.608 19.5v-12L12 1.5zm0 3.2L4.108 9.2v9.6L12 23.3l7.892-4.5v-9.6L12 4.7z" />
    </svg>
  ),
  nestjs: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M11.7.2C5.3.7.2 5.8.2 12.2c0 6.6 5.4 12 12 12 6.4 0 11.5-5.1 12-11.5.1-.9-.6-1.7-1.5-1.7-.8 0-1.5.6-1.6 1.4-.4 5-4.5 9-9.6 9-5.3 0-9.6-4.3-9.6-9.6 0-5.1 4-9.2 9-9.6.8-.1 1.4-.8 1.4-1.6 0-.9-.8-1.5-1.6-1.4z" />
    </svg>
  ),
  fastapi: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm-1.1 17.5v-5.2H7.6l5.5-8.8v5.2h3.3l-5.5 8.8z" />
    </svg>
  ),
  django: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12.983 0h3.197v18.723c-1.127.31-2.48.464-3.775.464-3.52 0-5.521-1.577-5.521-4.225 0-2.619 1.944-4.253 4.901-4.253.451 0 .845.028 1.198.084V6.478c-.423-.056-.902-.084-1.437-.084-2.817 0-4.901 1.098-5.803 3.042h-.141V.394h3.183v5.802h.085c.873-1.634 2.535-2.563 4.873-2.563.45 0 .845.028 1.239.084V0z" />
    </svg>
  ),
  aspnetcore: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-4 6h3v8H8V8zm5 0h3c1.66 0 3 1.34 3 3s-1.34 3-3 3h-3V8zm3 4.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-1.5v3H16z" />
    </svg>
  ),
  dotnet: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M5.5 16.5A1.5 1.5 0 117 15a1.5 1.5 0 01-1.5 1.5zm4-6.5h3v6.5h-3V10zm5 0h3c1.66 0 3 1.34 3 3s-1.34 3-3 3h-3V10z" />
    </svg>
  ),
  celery: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2V7h2v10z" />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  postgresql: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c2.5 0 4.5 1.5 4.5 3.5S14.5 12 12 12s-4.5-1.5-4.5-3.5S9.5 5 12 5zm-5 8.5c0-1.2 2.24-2.5 5-2.5s5 1.3 5 2.5V17c0 1.2-2.24 2.5-5 2.5s-5-1.3-5-2.5v-3.5z" />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 0s-6.3 7.8-6.3 12.6C5.7 17.5 8.5 24 12 24s6.3-6.5 6.3-11.4C18.3 7.8 12 0 12 0zm.8 19.3V4.7c2.9 3.5 3.8 7.3 3.8 8.9 0 3.3-1.7 5.7-3.8 5.7z" />
    </svg>
  ),
  supabase: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M13.35 24V12.75H22.5L10.65 0V11.25H1.5L13.35 24Z" />
    </svg>
  ),
  aws: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 0L2 6v12l10 6 10-6V6L12 0zm0 3.2l6.8 4.1v7.4L12 18.8 5.2 14.7V7.3L12 3.2z" />
    </svg>
  ),
  railway: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2L2 22h20L12 2zm0 6l5.5 11h-11L12 8z" />
    </svg>
  ),
  vercel: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 1L24 22H0L12 1Z" />
    </svg>
  ),
  openai: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M22.28 9.37a6 6 0 00-.54-5.26 6.06 6.06 0 00-6.61-2.73 6.06 6.06 0 00-4.81-2.38 6.06 6.06 0 00-5.8 4.24 6.06 6.06 0 00-4.3 2.92 6.06 6.06 0 00.74 7.15 6 6 0 00.54 5.26 6.06 6.06 0 006.61 2.73 6.06 6.06 0 004.81 2.38 6.06 6.06 0 005.8-4.24 6.06 6.06 0 004.3-2.92 6.06 6.06 0 00-.74-7.15z" />
    </svg>
  ),
  claude: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 15a5 5 0 110-10 5 5 0 010 10z" />
    </svg>
  ),
  gemini: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z" />
    </svg>
  ),
  aimodels: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 9L2 16l10 5 10-5-10-5z" />
    </svg>
  ),
  llms: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M4 4h16v4H4V4zm0 6h16v4H4v-4zm0 6h16v4H4v-4z" />
    </svg>
  ),
  rag: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2L4 6v12l8 4 8-4V6l-8-4zm0 3l5 2.5-5 2.5-5-2.5L12 5z" />
    </svg>
  ),
  aiagents: (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2a4 4 0 014 4c0 1.9-1.3 3.5-3 3.9v3.2c3.4.5 6 3.4 6 7h-2c0-2.8-2.2-5-5-5s-5 2.2-5 5H5c0-3.6 2.6-6.5 6-7V9.9C9.3 9.5 8 7.9 8 6a4 4 0 014-4zm0 2a2 2 0 100 4 2 2 0 000-4z" />
    </svg>
  ),
};

// ─── MASTER TECH MODULES DATABASE ───
export const TECH_MODULES: TechModule[] = [
  // Languages
  { id: "python", name: "Python", category: "LANGUAGES", brandColor: "#3776AB", tagline: "Data Pipelines & AI Engine", deps: ["fastapi", "celery", "redis", "postgresql", "openai"], iconSvg: Icons.python },
  { id: "javascript", name: "JavaScript", category: "LANGUAGES", brandColor: "#F7DF1E", tagline: "Dynamic Scripting Core", deps: ["react", "nodejs", "typescript"], iconSvg: Icons.javascript },
  { id: "typescript", name: "TypeScript", category: "LANGUAGES", brandColor: "#3178C6", tagline: "Strict Type Integrity", deps: ["react", "nextjs", "nodejs", "nestjs"], iconSvg: Icons.typescript },
  { id: "sql", name: "SQL", category: "LANGUAGES", brandColor: "#CC292B", tagline: "Structured Relational Query", deps: ["postgresql", "supabase", "mongodb"], iconSvg: Icons.sql },
  { id: "csharp", name: "C#", category: "LANGUAGES", brandColor: "#239120", tagline: "Enterprise Object Systems", deps: ["aspnetcore", "dotnet"], iconSvg: Icons.csharp },

  // Frontend
  { id: "react", name: "React", category: "FRONTEND", brandColor: "#61DAFB", tagline: "UI Component Architecture", deps: ["nextjs", "tailwind", "astro"], iconSvg: Icons.react },
  { id: "nextjs", name: "Next.js", category: "FRONTEND", brandColor: "#000000", tagline: "Server-Side React Platform", deps: ["react", "tailwind", "vercel"], iconSvg: Icons.nextjs },
  { id: "astro", name: "Astro", category: "FRONTEND", brandColor: "#FF5D01", tagline: "Zero-JS Island Architecture", deps: ["tailwind", "react"], iconSvg: Icons.astro },
  { id: "tailwind", name: "Tailwind CSS", category: "FRONTEND", brandColor: "#06B6D4", tagline: "Utility-First Design System", deps: ["react", "nextjs"], iconSvg: Icons.tailwind },
  { id: "flutter", name: "Flutter", category: "FRONTEND", brandColor: "#02569B", tagline: "Multi-Platform Native UI", deps: ["dart", "firebase"], iconSvg: Icons.flutter },

  // Backend
  { id: "nodejs", name: "Node.js", category: "BACKEND", brandColor: "#339933", tagline: "Asynchronous Event Runtime", deps: ["nestjs", "postgresql", "redis", "vercel"], iconSvg: Icons.nodejs },
  { id: "nestjs", name: "NestJS", category: "BACKEND", brandColor: "#E0234E", tagline: "Modular Microservices", deps: ["nodejs", "postgresql", "redis"], iconSvg: Icons.nestjs },
  { id: "fastapi", name: "FastAPI", category: "BACKEND", brandColor: "#009688", tagline: "High-Performance Python API", deps: ["python", "celery", "postgresql"], iconSvg: Icons.fastapi },
  { id: "django", name: "Django", category: "BACKEND", brandColor: "#092E20", tagline: "Batteries-Included Backend", deps: ["python", "postgresql"], iconSvg: Icons.django },
  { id: "aspnetcore", name: "ASP.NET Core", category: "BACKEND", brandColor: "#512BD4", tagline: "High-Throughput Web Framework", deps: ["csharp", "dotnet", "sql"], iconSvg: Icons.aspnetcore },
  { id: "dotnet", name: ".NET", category: "BACKEND", brandColor: "#512BD4", tagline: "Cross-Platform Runtime", deps: ["csharp", "aspnetcore"], iconSvg: Icons.dotnet },
  { id: "celery", name: "Celery", category: "BACKEND", brandColor: "#37814A", tagline: "Distributed Task Queue", deps: ["redis", "python", "fastapi"], iconSvg: Icons.celery },
  { id: "redis", name: "Redis", category: "BACKEND", brandColor: "#DC382D", tagline: "In-Memory Data Structure", deps: ["celery", "postgresql", "nodejs"], iconSvg: Icons.redis },

  // Database
  { id: "postgresql", name: "PostgreSQL", category: "DATABASE", brandColor: "#4169E1", tagline: "ACID Relational Engine", deps: ["supabase", "fastapi", "nestjs"], iconSvg: Icons.postgresql },
  { id: "mongodb", name: "MongoDB", category: "DATABASE", brandColor: "#47A248", tagline: "Document Object Store", deps: ["nodejs", "nestjs"], iconSvg: Icons.mongodb },
  { id: "supabase", name: "Supabase", category: "DATABASE", brandColor: "#3ECF8E", tagline: "Realtime Postgres Platform", deps: ["postgresql", "nextjs"], iconSvg: Icons.supabase },

  // Cloud
  { id: "aws", name: "AWS", category: "CLOUD", brandColor: "#FF9900", tagline: "Global Cloud Infrastructure", deps: ["railway", "postgresql", "python"], iconSvg: Icons.aws },
  { id: "railway", name: "Railway", category: "CLOUD", brandColor: "#0B0D0E", tagline: "Instant Infrastructure Deploy", deps: ["nodejs", "fastapi", "postgresql"], iconSvg: Icons.railway },
  { id: "vercel", name: "Vercel", category: "CLOUD", brandColor: "#000000", tagline: "Global Edge Network", deps: ["nextjs", "astro", "tailwind"], iconSvg: Icons.vercel },

  // AI
  { id: "openai", name: "OpenAI", category: "AI", brandColor: "#10A37F", tagline: "GPT-4o & Embeddings", deps: ["aimodels", "llms", "rag", "aiagents", "python"], iconSvg: Icons.openai },
  { id: "claude", name: "Claude", category: "AI", brandColor: "#D97757", tagline: "Anthropic Reasoning Engine", deps: ["aimodels", "llms", "rag", "aiagents", "python"], iconSvg: Icons.claude },
  { id: "gemini", name: "Gemini", category: "AI", brandColor: "#8E75FF", tagline: "Multimodal Neural Net", deps: ["aimodels", "llms", "rag", "aiagents", "python"], iconSvg: Icons.gemini },
  { id: "aimodels", name: "AI Models", category: "AI", brandColor: "#C0714A", tagline: "Custom Fine-Tuned Weights", deps: ["llms", "rag", "aiagents"], iconSvg: Icons.aimodels },
  { id: "llms", name: "LLMs", category: "AI", brandColor: "#C0714A", tagline: "Large Language Foundations", deps: ["aimodels", "rag", "aiagents"], iconSvg: Icons.llms },
  { id: "rag", name: "RAG", category: "AI", brandColor: "#C0714A", tagline: "Vector Retrieval Systems", deps: ["llms", "aiagents", "postgresql"], iconSvg: Icons.rag },
  { id: "aiagents", name: "AI Agents", category: "AI", brandColor: "#C0714A", tagline: "Autonomous Task Executing", deps: ["aimodels", "llms", "python", "fastapi"], iconSvg: Icons.aiagents },
];

const CATEGORIES: { label: string; value: Category }[] = [
  { label: "ALL MODULES", value: "ALL" },
  { label: "LANGUAGES", value: "LANGUAGES" },
  { label: "FRONTEND", value: "FRONTEND" },
  { label: "BACKEND", value: "BACKEND" },
  { label: "DATABASE", value: "DATABASE" },
  { label: "CLOUD", value: "CLOUD" },
  { label: "ARTIFICIAL INTELLIGENCE", value: "AI" },
];

export default function EngineeringEcosystem() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("ALL");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Card element position refs for rendering SVG connection lines
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; color: string }[]>([]);

  // Mouse tracking for sub-pixel magnetic repulsion
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Filtered Modules
  const filteredModules = useMemo(() => {
    if (selectedCategory === "ALL") return TECH_MODULES;
    return TECH_MODULES.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  // Compute SVG line positions when hovering a module
  useEffect(() => {
    if (!hoveredId || !containerRef.current) {
      setLines([]);
      return;
    }

    const currentModule = TECH_MODULES.find((m) => m.id === hoveredId);
    if (!currentModule || !currentModule.deps || currentModule.deps.length === 0) {
      setLines([]);
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const sourceEl = cardRefs.current.get(hoveredId);
    if (!sourceEl) return;

    const sourceRect = sourceEl.getBoundingClientRect();
    const x1 = sourceRect.left + sourceRect.width / 2 - containerRect.left;
    const y1 = sourceRect.top + sourceRect.height / 2 - containerRect.top;

    const newLines: { x1: number; y1: number; x2: number; y2: number; color: string }[] = [];

    currentModule.deps.forEach((targetId) => {
      const targetEl = cardRefs.current.get(targetId);
      if (targetEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const x2 = targetRect.left + targetRect.width / 2 - containerRect.left;
        const y2 = targetRect.top + targetRect.height / 2 - containerRect.top;
        newLines.push({ x1, y1, x2, y2, color: currentModule.brandColor });
      }
    });

    setLines(newLines);
  }, [hoveredId, filteredModules]);

  // Determine active highlighted set when hovering
  const activeHighlightSet = useMemo(() => {
    if (!hoveredId) return new Set<string>();
    const currentModule = TECH_MODULES.find((m) => m.id === hoveredId);
    const set = new Set<string>([hoveredId]);
    if (currentModule?.deps) {
      currentModule.deps.forEach((d) => set.add(d));
    }
    return set;
  }, [hoveredId]);

  return (
    <section className="relative w-full min-h-screen bg-[#F2EEE4] text-[#2D151F] py-24 md:py-36 px-margin-mobile md:px-margin-desktop overflow-hidden border-b-3 border-[#2D151F]">
      
      {/* ─── Architectural 3% Opacity Micro-Grid & Grain ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #2D151F 1px, transparent 1px),
            linear-gradient(to bottom, #2D151F 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        
        {/* ─── Editorial Header Composition ─── */}
        <div className="flex flex-col gap-6 border-b border-[#2D151F]/15 pb-12">
          
          <div className="flex items-center justify-between font-label-mono text-xs uppercase tracking-widest text-[#2D151F]/70 font-semibold">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C0714A] animate-pulse" />
              <span>WEBZIO / OS — STACK INTELLIGENCE</span>
            </div>
            <span>STABLE ENGINE V.2026</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <h2
                className="font-headline-lg text-4xl sm:text-6xl md:text-7xl lg:text-[88px] font-black uppercase tracking-tighter leading-none text-[#2D151F]"
                style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
              >
                ENGINEERING
                <br />
                <span className="text-outline-maroon">ECOSYSTEM</span>
              </h2>
            </div>
            <div className="md:col-span-4">
              <p className="font-body-lg text-base md:text-lg text-[#2D151F]/80 font-medium leading-relaxed border-l-2 border-[#C0714A] pl-4">
                This is the technology ecosystem powering every Webzio product.
                The technologies are evidence—not decoration.
              </p>
            </div>
          </div>

        </div>

        {/* ─── Swiss Minimalist Category Filter Pills ─── */}
        <div className="flex flex-wrap items-center gap-2.5 md:gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`relative px-4 py-2 rounded-full font-label-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer select-none border ${
                  isActive
                    ? "bg-[#2D151F] text-[#F2EEE4] border-[#2D151F] shadow-sm"
                    : "bg-transparent text-[#2D151F]/70 border-[#2D151F]/20 hover:border-[#2D151F] hover:text-[#2D151F]"
                }`}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 rounded-full border-2 border-[#2D151F] pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ─── SVG Dependency Connection Graph Overlay ─── */}
        <div ref={containerRef} className="relative w-full">
          
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
            {lines.map((line, idx) => (
              <g key={`line-${idx}`}>
                {/* Glow shadow line */}
                <path
                  d={`M ${line.x1} ${line.y1} C ${line.x1} ${(line.y1 + line.y2) / 2}, ${line.x2} ${(line.y1 + line.y2) / 2}, ${line.x2} ${line.y2}`}
                  fill="none"
                  stroke={line.color}
                  strokeWidth="3"
                  strokeOpacity="0.25"
                />
                {/* Active animated stroke */}
                <path
                  d={`M ${line.x1} ${line.y1} C ${line.x1} ${(line.y1 + line.y2) / 2}, ${line.x2} ${(line.y1 + line.y2) / 2}, ${line.x2} ${line.y2}`}
                  fill="none"
                  stroke={line.color}
                  strokeWidth="1.75"
                  strokeDasharray="6 4"
                  className="animate-[dash_1s_linear_infinite]"
                />
                {/* Endpoint target dot */}
                <circle cx={line.x2} cy={line.y2} r="4" fill={line.color} />
              </g>
            ))}
          </svg>

          {/* ─── Module Grid Composition ─── */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 md:gap-4 z-10 relative"
          >
            <AnimatePresence mode="popLayout">
              {filteredModules.map((module, i) => {
                const isHovered = hoveredId === module.id;
                const isDependencyHighlighted = activeHighlightSet.has(module.id);
                const isDimmed = hoveredId !== null && !isDependencyHighlighted;

                return (
                  <motion.div
                    key={module.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{
                      opacity: isDimmed ? 0.35 : 1,
                      scale: isHovered ? 1.06 : 1,
                      filter: isDimmed ? "grayscale(80%) blur(0.5px)" : "none",
                    }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    ref={(el) => {
                      if (el) cardRefs.current.set(module.id, el);
                      else cardRefs.current.delete(module.id);
                    }}
                    onMouseEnter={() => setHoveredId(module.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`group relative p-4 md:p-5 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between h-36 md:h-40 select-none ${
                      isHovered
                        ? "bg-white border-[#2D151F] shadow-xl z-30"
                        : isDependencyHighlighted
                        ? "bg-[#2D151F]/10 border-[#C0714A] z-20"
                        : "bg-[#2D151F]/[0.03] border-[#2D151F]/15 hover:border-[#2D151F]/40"
                    }`}
                  >
                    {/* Top Row: Icon & Category */}
                    <div className="flex items-start justify-between">
                      {/* Monochrome to Brand Color Transition */}
                      <div
                        className="transition-all duration-300 transform group-hover:scale-110"
                        style={{
                          color: isHovered ? module.brandColor : "#2D151F",
                        }}
                      >
                        {module.iconSvg}
                      </div>

                      <span className="font-label-mono text-[10px] text-[#2D151F]/50 font-bold tracking-wider uppercase">
                        {module.category}
                      </span>
                    </div>

                    {/* Bottom Row: Name & Tagline */}
                    <div>
                      <h3
                        className="font-headline-md text-base md:text-lg font-bold text-[#2D151F] tracking-tight group-hover:translate-x-1 transition-transform duration-300"
                        style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
                      >
                        {module.name}
                      </h3>
                      <p className="font-label-mono text-[11px] text-[#2D151F]/70 font-medium truncate mt-0.5">
                        {module.tagline}
                      </p>
                    </div>

                    {/* Active Border Accent */}
                    {isHovered && (
                      <motion.div
                        layoutId="activeModuleBorder"
                        className="absolute inset-0 rounded-xl border-2 pointer-events-none"
                        style={{ borderColor: module.brandColor }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* ─── Bottom Status Hairline ─── */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-[#2D151F]/15 pt-6 font-label-mono text-xs text-[#2D151F]/60 font-semibold gap-4">
          <div className="flex items-center gap-4">
            <span>31 ACTIVE MODULES</span>
            <span>|</span>
            <span>HOVER ANY MODULE TO REVEAL DEPENDENCY GRAPH</span>
          </div>
          <div className="flex items-center gap-2 text-[#C0714A]">
            <span>100% PRODUCTION READY ENGINE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
