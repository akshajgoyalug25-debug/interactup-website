"use client";

import React, { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { ConceptAEditorial } from "@/components/creative/ConceptAEditorial";
import { ConceptBYouthMovement } from "@/components/creative/ConceptBYouthMovement";
import { ConceptCGlobalPlatform } from "@/components/creative/ConceptCGlobalPlatform";

type ConceptId = "A" | "B" | "C";
type Viewport = "desktop" | "mobile";

export function CreativePreviewClient() {
  const [concept, setConcept] = useState<ConceptId>("B");
  const [viewport, setViewport] = useState<Viewport>("desktop");

  const isMobile = viewport === "mobile";

  return (
    <div className="min-h-screen bg-ivory-muted text-navy">
      {/* Sticky Concept Switcher Toolbar */}
      <div className="sticky top-16 sm:top-18 z-40 bg-white/95 backdrop-blur border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy/60 mr-1">
              Creative Concept:
            </span>
            {(
              [
                { id: "A", label: "A. Immersive Editorial" },
                { id: "B", label: "B. Youth Movement" },
                { id: "C", label: "C. Global Platform" },
              ] as const
            ).map((tab) => {
              const active = concept === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setConcept(tab.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? "bg-navy text-lime"
                      : "bg-ivory text-navy/80 hover:bg-navy/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-pressed={viewport === "desktop"}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 ${
                viewport === "desktop"
                  ? "bg-blue text-ivory"
                  : "bg-ivory text-navy/80"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-pressed={viewport === "mobile"}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 ${
                viewport === "mobile"
                  ? "bg-blue text-ivory"
                  : "bg-ivory text-navy/80"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile (390px)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rendered Concept Frame */}
      <div className={isMobile ? "py-8 px-4 flex justify-center" : ""}>
        <div
          className={
            isMobile
              ? "@container w-[390px] max-w-full rounded-3xl overflow-hidden border-4 border-navy shadow-2xl"
              : "@container w-full"
          }
        >
          {concept === "A" && <ConceptAEditorial compact={isMobile} />}
          {concept === "B" && <ConceptBYouthMovement compact={isMobile} />}
          {concept === "C" && <ConceptCGlobalPlatform compact={isMobile} />}
        </div>
      </div>
    </div>
  );
}
