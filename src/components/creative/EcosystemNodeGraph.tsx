"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ECOSYSTEMS } from "@/data/interactup";
import { Spotlight } from "@/components/ui/spotlight";
import { BorderBeam } from "@/components/ui/border-beam";

const ACCENT_HEX: Record<string, string> = {
  lime: "#C6F36A",
  blue: "#5267FF",
  coral: "#FF815F",
};

export function EcosystemNodeGraph({ compact = false }: { compact?: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeEco = ECOSYSTEMS[activeIdx];

  // Calculate 13 radial positions around center (250, 250) in a 500x500 SVG viewBox
  const cx = 250;
  const cy = 250;
  const radius = 185;

  const nodes = ECOSYSTEMS.map((eco, i) => {
    const angle = (i / ECOSYSTEMS.length) * Math.PI * 2 - Math.PI / 2;
    // Round to 2 decimal places so Node SSR and browser V8 trig match identically
    const x = Number((cx + radius * Math.cos(angle)).toFixed(2));
    const y = Number((cy + radius * Math.sin(angle)).toFixed(2));
    const labelY = Number((y + 4).toFixed(2));
    return { eco, x, y, labelY, i, color: ACCENT_HEX[eco.accent] };
  });

  return (
    <div className={`grid gap-8 items-center ${compact ? "grid-cols-1" : "grid-cols-1 @5xl:grid-cols-12"}`}>
      {/* Left: Interactive Radial Node Graph (Container >= 448px) + Mobile Pill Fallback (< 448px) */}
      <div className={compact ? "" : "@5xl:col-span-6"}>
        <div className="hidden @md:block relative rounded-3xl bg-navy-light/50 border border-navy-border p-4">
          <svg
            viewBox="0 0 500 500"
            className="w-full max-w-[460px] mx-auto h-auto select-none"
            role="img"
            aria-label="Interactive 13-ecosystem node network centered on InteractUp"
          >
            {/* Outer subtle orbit ring */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="#25334d"
              strokeDasharray="4 6"
              strokeWidth="1.2"
            />
            <circle
              cx={cx}
              cy={cy}
              r={radius * 0.56}
              fill="none"
              stroke="#1f2c44"
              strokeWidth="1"
            />

            {/* Animated connection lines from center to all 13 nodes */}
            {nodes.map((node) => {
              const isSelected = node.i === activeIdx;
              return (
                <line
                  key={`line-${node.eco.slug}`}
                  x1={cx}
                  y1={cy}
                  x2={node.x}
                  y2={node.y}
                  stroke={isSelected ? node.color : "#2a3b59"}
                  strokeWidth={isSelected ? 2.5 : 1.2}
                  strokeOpacity={isSelected ? 0.95 : 0.6}
                />
              );
            })}

            {/* Center InteractUp Node */}
            <g>
              <circle cx={cx} cy={cy} r="44" fill="#101827" stroke="#C6F36A" strokeWidth="2.5" />
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fill="#F6F5F0"
                fontSize="13"
                fontWeight="700"
                fontFamily="var(--font-display)"
              >
                InteractUp
              </text>
              <text
                x={cx}
                y={cy + 13}
                textAnchor="middle"
                fill="#C6F36A"
                fontSize="9"
                fontWeight="600"
              >
                13 ECOSYSTEMS
              </text>
            </g>

            {/* 13 Interactive Outer Nodes */}
            {nodes.map((node) => {
              const isSelected = node.i === activeIdx;
              return (
                <g
                  key={node.eco.slug}
                  onClick={() => setActiveIdx(node.i)}
                  onMouseEnter={() => setActiveIdx(node.i)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${node.eco.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(node.i);
                    }
                  }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 22 : 16}
                    fill={isSelected ? node.color : "#101827"}
                    stroke={node.color}
                    strokeWidth={isSelected ? 3 : 1.8}
                  />
                  <text
                    x={node.x}
                    y={node.labelY}
                    textAnchor="middle"
                    fill={isSelected ? "#101827" : "#F6F5F0"}
                    fontSize="10"
                    fontWeight="700"
                  >
                    {String(node.i + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile-friendly interactive node selector (< 448px container) */}
        <div className="@md:hidden flex flex-wrap gap-2">
          {ECOSYSTEMS.map((eco, idx) => (
            <button
              key={eco.slug}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                idx === activeIdx
                  ? "bg-lime text-navy"
                  : "bg-navy-light border border-navy-border text-ivory/80"
              }`}
            >
              {String(idx + 1).padStart(2, "0")} &bull; {eco.name}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Spotlight Detail Stage */}
      <div className={compact ? "" : "@5xl:col-span-6"}>
        <motion.div
          key={activeEco.slug}
          initial={{ opacity: 0.7, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative rounded-3xl bg-navy-light border border-navy-border p-7 sm:p-9 space-y-6 overflow-hidden"
        >
          <Spotlight className="from-lime/20 via-blue/15 to-transparent" size={260} />
          <BorderBeam
            size={90}
            duration={8}
            colorFrom="#C6F36A"
            colorTo="#5267FF"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-navy border border-navy-border text-xs font-bold uppercase tracking-[0.12em] text-lime">
                Node {String(activeIdx + 1).padStart(2, "0")} / 13 &bull;{" "}
                {activeEco.categoryLabel}
              </span>
              <span className="text-xs text-ivory/65">{activeEco.access}</span>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.14em] text-coral font-semibold">
                {activeEco.kicker}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ivory mt-1">
                {activeEco.name}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
              {activeEco.description}
            </p>

            <ul className="space-y-2">
              {activeEco.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-ivory/85"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-lime shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-navy-border flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-ivory/60">{activeEco.cadence}</span>
              <Link
                href={`/ecosystem/${activeEco.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lime text-navy font-display font-bold text-xs sm:text-sm hover:bg-lime/90 transition-colors"
              >
                <span>Explore {activeEco.name}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
