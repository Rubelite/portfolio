"use client";
import { useState } from "react";
import type { CaseStudy } from "@/data/content";

interface Props {
  study: CaseStudy;
  index: number;
}

export default function CaseCard({ study, index }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-sm overflow-hidden transition-all duration-300 ${
        open
          ? "border-purple-brand/50"
          : "border-purple-light/10 hover:border-purple-brand/30"
      }`}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left"
        aria-expanded={open}
      >
        <div className="flex items-start justify-between gap-4 px-6 md:px-10 py-8 hover:bg-purple-brand/4 transition-colors">
          <div className="flex-1 min-w-0">
            {/* Meta tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-[10px] tracking-[2px] uppercase px-2.5 py-1 bg-purple-brand/20 text-purple-light rounded-sm">
                {study.tag}
              </span>
              <span className="text-[10px] tracking-[2px] uppercase px-2.5 py-1 bg-white/8 text-white/50 rounded-sm">
                {study.platform}
              </span>
              <span className="text-[10px] tracking-[2px] uppercase px-2.5 py-1 bg-white/8 text-white/50 rounded-sm hidden sm:inline">
                {study.company}
              </span>
            </div>
            {/* Index + title */}
            <div className="flex items-baseline gap-4">
              <span className="font-heading font-bold text-purple-light/40 text-sm shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-light text-white text-[clamp(22px,3vw,34px)] leading-tight tracking-tight">
                {study.title}
              </h3>
            </div>
            {/* Summary */}
            <p className="text-white/45 text-sm leading-relaxed mt-2 max-w-xl ml-9">
              {study.summary}
            </p>
          </div>
          {/* Toggle icon */}
          <div
            className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-all duration-300 ${
              open
                ? "border-purple-brand bg-purple-brand/20 rotate-45"
                : "border-purple-light/20 text-purple-light"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </button>

      {/* Expanded body */}
      {open && (
        <div className="border-t border-purple-light/8 px-6 md:px-10 py-8 case-body-enter">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">

            {/* Left column — info */}
            <div className="flex flex-col gap-8">
              {/* Problem */}
              <div>
                <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-3">
                  The problem
                </p>
                <p className="text-white/65 text-sm leading-relaxed">
                  {study.problem}
                </p>
              </div>

              {/* Contribution */}
              <div>
                <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-3">
                  My contribution
                </p>
                <ul className="flex flex-col gap-1.5">
                  {study.contributions.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2.5 text-sm text-white/60"
                    >
                      <span className="text-purple-light mt-0.5 text-xs">–</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution */}
              <div>
                <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-3">
                  Solution
                </p>
                <ul className="flex flex-col gap-1.5">
                  {study.solutions.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2.5 text-sm text-white/60"
                    >
                      <span className="text-purple-light mt-0.5 text-xs">–</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outcome */}
              <div className="bg-purple-brand/10 border border-purple-brand/20 rounded-sm p-5">
                <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-2">
                  Outcome
                </p>
                <p className="text-white/75 text-sm leading-relaxed">
                  {study.outcome}
                </p>
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-purple-light border-b border-purple-light/30 hover:border-purple-light pb-0.5 transition-colors self-start"
              >
                View full case study
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Right column — screens */}
            <div>
              <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-4">
                Key screens
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {study.screens.map((screen, i) => (
                  <div
                    key={screen.label}
                    className={`relative rounded-md overflow-hidden bg-gradient-to-br ${screen.gradient} border border-purple-light/10 flex items-center justify-center ${
                      i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    {/* Browser dots */}
                    <div className="absolute top-2 left-2.5 flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-white/15 block"
                        />
                      ))}
                    </div>
                    {/* Screen label */}
                    <span className="text-white/20 text-[9px] tracking-wider uppercase text-center px-2">
                      {screen.label}
                    </span>
                    {/* Grid overlay */}
                    <div className="absolute inset-0 grid-texture opacity-20" />
                  </div>
                ))}
              </div>

              {/* Project meta */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="border-t border-purple-light/15 pt-3">
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">
                    Platform
                  </p>
                  <p className="text-white/70 text-sm">{study.platform}</p>
                </div>
                <div className="border-t border-purple-light/15 pt-3">
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">
                    Role
                  </p>
                  <p className="text-white/70 text-sm">Product Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
