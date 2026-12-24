"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ECOSYSTEMS } from "@/data/interactup";

// Architectural spiral/layered coordinates inside a 560x480 stage (deterministic to 2 decimals)
const ARCH_COORDS: [number, number][] = [
  [120, 96],
  [218, 66],
  [336, 72],
  [438, 114],
  [476, 198],
  [460, 294],
  [392, 376],
  [292, 412],
  [184, 402],
  [104, 344],
  [78, 254],
  [156, 174],
  [390, 224],
];

export function InteractUpUniverse() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeEco = ECOSYSTEMS[activeIdx];
  const coreX = 280;
  const coreY = 238;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Left: Layered Architectural Dimensional Network (Desktop) + Mobile Selector */}
      <div className="lg:col-span-6">
        <div className="hidden md:block relative border border-graphite-border bg-charcoal/50 p-4">
          <svg
            viewBox="0 0 560 480"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Layered architectural network connecting InteractUp to its 13 ecosystems"
          >
            {/* Architectural Elliptical Depth Planes */}
            <ellipse
              cx={coreX}
              cy={coreY}
              rx="212"
              ry="162"
              transform={`rotate(-12 ${coreX} ${coreY})`}
              fill="none"
              stroke="rgba(232,226,216,0.08)"
              strokeWidth="1"
            />
            <ellipse
              cx={coreX}
              cy={coreY}
              rx="148"
              ry="108"
              transform={`rotate(16 ${coreX} ${coreY})`}
              fill="none"
              stroke="rgba(165,138,104,0.18)"
              strokeWidth="1"
            />

            {/* Curved Architectural Connection Arcs */}
            {ECOSYSTEMS.map((eco, i) => {
              const [nx, ny] = ARCH_COORDS[i];
              const isSelected = i === activeIdx;
              const ctrlX = Number(((coreX + nx) / 2 + (ny - coreY) * 0.14).toFixed(2));
              const ctrlY = Number(((coreY + ny) / 2 - (nx - coreX) * 0.14).toFixed(2));
              return (
                <path
                  key={`arc-${eco.slug}`}
                  d={`M ${coreX} ${coreY} Q ${ctrlX} ${ctrlY} ${nx} ${ny}`}
                  fill="none"
                  stroke={isSelected ? "#A58A68" : "rgba(232,226,216,0.10)"}
                  strokeWidth={isSelected ? 1.75 : 0.9}
                />
              );
            })}

            {/* Central Architectural Core */}
            <g>
              <rect
                x={coreX - 42}
                y={coreY - 42}
                width="84"
                height="84"
                transform={`rotate(45 ${coreX} ${coreY})`}
                fill="#10100F"
                stroke="#A58A68"
                strokeWidth="1.25"
              />
              <text
                x={coreX}
                y={coreY - 2}
                textAnchor="middle"
                fill="#E8E2D8"
                fontSize="9.5"
                fontWeight="500"
                letterSpacing="2.4"
                fontFamily="var(--font-display)"
              >
                INTERACTUP
              </text>
              <text
                x={coreX}
                y={coreY + 12}
                textAnchor="middle"
                fill="#A58A68"
                fontSize="8"
                fontFamily="var(--font-mono)"
              >
                13 PILLARS
              </text>
            </g>

            {/* 13 Architectural Nodes */}
            {ECOSYSTEMS.map((eco, i) => {
              const [nx, ny] = ARCH_COORDS[i];
              const isSelected = i === activeIdx;
              return (
                <g
                  key={eco.slug}
                  onClick={() => setActiveIdx(i)}
                  onMouseEnter={() => setActiveIdx(i)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${eco.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(i);
                    }
                  }}
                >
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isSelected ? 20 : 14}
                    fill={isSelected ? "#A58A68" : "#181715"}
                    stroke={isSelected ? "#E8E2D8" : "rgba(232,226,216,0.22)"}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    x={nx}
                    y={ny + 3.5}
                    textAnchor="middle"
                    fill={isSelected ? "#10100F" : "#E8E2D8"}
                    fontSize="9.5"
                    fontWeight="500"
                    fontFamily="var(--font-mono)"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Accessible Selector */}
        <div className="md:hidden grid grid-cols-1 gap-2">
          {ECOSYSTEMS.map((eco, idx) => (
            <button
              key={eco.slug}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`text-left px-4 py-3 border transition-colors flex items-center justify-between ${
                idx === activeIdx
                  ? "bg-elevated border-bronze text-ivory"
                  : "bg-charcoal border-graphite-border text-silver"
              }`}
            >
              <span className="text-sm font-medium">
                <span className="font-mono text-xs text-bronze mr-2.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {eco.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                {idx === activeIdx ? "ACTIVE" : ""}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Exhibition Plaque & Editorial Index */}
      <div className="lg:col-span-6 space-y-8">
        <motion.div
          key={activeEco.slug}
          initial={{ opacity: 0.55, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="border border-graphite-border bg-charcoal p-7 sm:p-10 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-graphite-border pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
              ECOSYSTEM {String(activeIdx + 1).padStart(2, "0")} / 13
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
              {activeEco.access}
            </span>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-silver">
              {activeEco.kicker}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-ivory">
              {activeEco.name}
            </h3>
          </div>

          <p className="text-base text-ivory/80 leading-relaxed">
            {activeEco.description}
          </p>

          <ul className="space-y-2.5 pt-1 border-t border-graphite-border/60">
            {activeEco.highlights.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-3 text-sm text-silver pt-2"
              >
                <span className="font-mono text-[10px] text-bronze">&mdash;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-5 border-t border-graphite-border flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs text-silver">
              {activeEco.cadence}
            </span>
            <Link
              href={`/ecosystem/${activeEco.slug}`}
              className="inline-flex items-center gap-2 px-5 py-3 border border-bronze text-ivory font-mono text-xs uppercase tracking-[0.14em] hover:bg-bronze hover:text-obsidian transition-colors"
            >
              <span>EXPLORE ECOSYSTEM</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Restrained Desktop Index */}
        <div className="hidden md:grid grid-cols-2 gap-x-6 gap-y-2 pt-2">
          {ECOSYSTEMS.map((eco, idx) => (
            <button
              key={eco.slug}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`text-left py-1 font-mono text-[11px] truncate transition-colors ${
                idx === activeIdx
                  ? "text-bronze"
                  : "text-silver/70 hover:text-ivory"
              }`}
            >
              {String(idx + 1).padStart(2, "0")} &middot; {eco.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
