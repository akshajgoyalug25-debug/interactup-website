"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  Compass,
  Globe,
  Building2,
  Sparkles,
  Monitor,
  Smartphone,
  Columns3,
} from "lucide-react";
import { ECOSYSTEMS, AUDIENCE_PILLARS, LIVE_PROJECT_TRACKS } from "@/data/interactup";

type DirectionKey = "all" | "A" | "B" | "C";
type ViewportMode = "desktop" | "mobile";

/* ============================================================================
   DIRECTION A — PREMIUM EDITORIAL
   ============================================================================ */
function DirectionAPreview({ compact }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-navy/15 bg-ivory text-navy shadow-sm">
      {/* Direction Label Bar */}
      <div className="bg-navy text-ivory px-4 py-2.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em]">
        <span>Direction A — Premium Editorial</span>
        <span className="text-lime">Minimal &bull; Typographic &bull; Storytelling</span>
      </div>

      {/* HERO (Light Ivory Editorial) */}
      <section className={`bg-ivory text-navy border-b border-navy/10 ${compact ? "p-6" : "p-8 sm:p-14 lg:p-16"}`}>
        <div className="max-w-4xl space-y-6">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-navy/60 font-medium">
            <span>InteractUp</span>
            <span aria-hidden="true">/</span>
            <span>6,000+ Members</span>
            <span aria-hidden="true">/</span>
            <span>45+ Campuses</span>
          </div>

          <h2 className={`font-display font-bold tracking-tight leading-[0.98] ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-6xl lg:text-7xl"}`}>
            Where young voices{" "}
            <span className="font-editorial italic font-normal text-blue">
              outgrow
            </span>{" "}
            the classroom.
          </h2>

          <p className={`text-navy/75 leading-relaxed max-w-2xl ${compact ? "text-sm" : "text-base sm:text-xl"}`}>
            A 100% free global public speaking, debate, and real-world
            execution community—connecting students, working professionals,
            campuses, and founders across 13 specialized ecosystems.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy text-ivory font-display font-semibold text-sm hover:bg-navy-light transition-colors"
            >
              <span>Enter the Community</span>
              <ArrowUpRight className="w-4 h-4 text-lime" aria-hidden="true" />
            </Link>
            <Link
              href="/speaker-booth"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-navy/25 text-navy font-display font-medium text-sm hover:border-navy transition-colors"
            >
              <span>Try 30s Speaker Booth</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: Editorial Manifesto & Scale (Dark Midnight Navy) */}
      <section className={`bg-navy text-ivory border-b border-navy-border ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12 items-end"}`}>
          <div className={compact ? "" : "lg:col-span-7 space-y-4"}>
            <span className="text-xs uppercase tracking-[0.18em] text-lime font-semibold">
              01 &mdash; The Premise
            </span>
            <h3 className={`font-editorial italic font-normal leading-tight ${compact ? "text-2xl mt-2" : "text-3xl sm:text-4xl mt-2"}`}>
              &ldquo;Bridging academic theory with live execution—without gatekeeping or fees.&rdquo;
            </h3>
          </div>
          <div className={`grid grid-cols-3 gap-4 ${compact ? "" : "lg:col-span-5"}`}>
            {[
              { v: "6,000+", l: "Members" },
              { v: "45+", l: "Campuses" },
              { v: "13", l: "Ecosystems" },
            ].map((stat) => (
              <div key={stat.l} className="border-t border-navy-border pt-3">
                <div className="font-display text-2xl sm:text-3xl font-bold text-lime">
                  {stat.v}
                </div>
                <div className="text-xs text-ivory/65 mt-0.5">{stat.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Curated Audience Index (Light Ivory) */}
      <section className={`bg-ivory text-navy ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className="space-y-6">
          <div className="text-xs uppercase tracking-[0.18em] text-navy/55 font-semibold">
            02 &mdash; Three Pathways
          </div>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {AUDIENCE_PILLARS.map((p, idx) => (
              <div
                key={p.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial italic text-xl text-blue">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="font-display font-bold text-lg text-navy">
                      {p.tag}
                    </div>
                    <div className="text-xs text-navy/65">{p.title}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/70">
                  Explore &rarr;
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   DIRECTION B — INTERACTIVE YOUTH ECOSYSTEM
   ============================================================================ */
function DirectionBPreview({ compact }: { compact?: boolean }) {
  const [selectedEcoIdx, setSelectedEcoIdx] = useState(0);
  const activeEco = ECOSYSTEMS[selectedEcoIdx];

  return (
    <div className="rounded-2xl overflow-hidden border border-navy-border bg-navy text-ivory shadow-sm">
      {/* Direction Label Bar */}
      <div className="bg-lime text-navy px-4 py-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
        <span>Direction B — Interactive Youth Ecosystem</span>
        <span>Kinetic &bull; Experimental &bull; Interactive</span>
      </div>

      {/* HERO (Dark Electric) */}
      <section className={`bg-navy text-ivory border-b border-navy-border ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className={`grid gap-8 items-center ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
          <div className={compact ? "space-y-5" : "lg:col-span-7 space-y-6"}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral text-navy text-xs font-bold uppercase tracking-[0.12em]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>6,000+ Builders &bull; 100% Free</span>
            </div>

            <h2 className={`font-display font-bold tracking-tight leading-[1.02] ${compact ? "text-3xl" : "text-4xl sm:text-6xl"}`}>
              Don&apos;t just network.{" "}
              <span className="text-lime">Speak, build &amp; ship</span>{" "}
              together.
            </h2>

            <p className="text-sm sm:text-base text-ivory/80 max-w-xl leading-relaxed">
              Conquer stage fear in 30-second speaking sprints, execute
              Pan-India live audits, and test startup ideas across 13 active
              student &amp; builder ecosystems.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/speaker-booth"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lime text-navy font-display font-bold text-sm"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>Launch 30s Booth</span>
              </Link>
              <Link
                href="/discover"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue text-ivory font-display font-semibold text-sm"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Find Your Circle</span>
              </Link>
            </div>
          </div>

          {/* Interactive Mini Orbit Card */}
          <div className={compact ? "" : "lg:col-span-5"}>
            <motion.div
              key={activeEco.slug}
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-navy-light border border-lime/40 p-6 space-y-4"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
                <span className="text-lime font-bold">
                  Ecosystem #{selectedEcoIdx + 1}
                </span>
                <span className="text-ivory/60">{activeEco.categoryLabel}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ivory">
                {activeEco.name}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                {activeEco.summary}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-navy-border text-xs">
                <span className="text-coral font-semibold">{activeEco.cadence}</span>
                <span className="text-ivory/70">{activeEco.access}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive 13-Ecosystem Pill Matrix (Light Ivory) */}
      <section className={`bg-ivory text-navy border-b border-navy/10 ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              Tap any of the 13 ecosystems to preview
            </h3>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-blue">
              Interactive Matrix
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {ECOSYSTEMS.map((eco, idx) => {
              const active = idx === selectedEcoIdx;
              return (
                <button
                  key={eco.slug}
                  type="button"
                  onClick={() => setSelectedEcoIdx(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? "bg-navy text-lime scale-[1.03]"
                      : "bg-white border border-navy/15 text-navy/80 hover:border-navy"
                  }`}
                >
                  {eco.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Kinetic Live Projects & Arena Strip (Dark Navy) */}
      <section className={`bg-navy text-ivory ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"}`}>
          {LIVE_PROJECT_TRACKS.slice(0, 3).map((track) => (
            <div
              key={track.key}
              className="rounded-xl bg-navy-light border border-navy-border p-5 space-y-2"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
                {track.status}
              </span>
              <h4 className="font-display text-lg font-bold">{track.title}</h4>
              <p className="text-xs text-ivory/70">{track.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   DIRECTION C — GLOBAL INNOVATION PLATFORM
   ============================================================================ */
function DirectionCPreview({ compact }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-navy/15 bg-white text-navy shadow-sm">
      {/* Direction Label Bar */}
      <div className="bg-blue text-ivory px-4 py-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
        <span>Direction C — Global Innovation Platform</span>
        <span>Structured &bull; Institutional &bull; Global</span>
      </div>

      {/* HERO (Structured Dark Grid) */}
      <section className={`bg-navy text-ivory border-b border-navy-border ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12 items-center"}`}>
          <div className={compact ? "space-y-5" : "lg:col-span-8 space-y-5"}>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory/70">
              <span className="px-2.5 py-1 rounded bg-navy-light border border-navy-border text-lime">
                Global &amp; Pan-India Network
              </span>
              <span>45+ Campuses &bull; 13 Ecosystems</span>
            </div>

            <h2 className={`font-display font-bold tracking-tight leading-[1.05] ${compact ? "text-3xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
              A structured talent, speaking &amp; live-execution network.
            </h2>

            <p className="text-sm sm:text-base text-ivory/75 max-w-2xl leading-relaxed">
              Connecting university chapters, corporate audit partners, working
              professionals, and early-stage builders through verified live
              projects, certified fluency cohorts, and international monthly
              meets.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/partners"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue text-ivory font-display font-semibold text-sm hover:bg-blue/90 transition-colors"
              >
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>Institutional &amp; Brand Partnerships</span>
              </Link>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-navy-border text-ivory font-display font-medium text-sm hover:border-lime hover:text-lime transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Explore Network Atlas</span>
              </Link>
            </div>
          </div>

          {/* Institutional Telemetry Card */}
          <div className={compact ? "" : "lg:col-span-4"}>
            <div className="rounded-xl bg-navy-light border border-navy-border p-5 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/55">
                Network Snapshot
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-navy border border-navy-border">
                  <div className="font-display text-2xl font-bold text-lime">6,000+</div>
                  <div className="text-[11px] text-ivory/65">Members</div>
                </div>
                <div className="p-3 rounded-lg bg-navy border border-navy-border">
                  <div className="font-display text-2xl font-bold text-ivory">45+</div>
                  <div className="text-[11px] text-ivory/65">Campuses</div>
                </div>
                <div className="p-3 rounded-lg bg-navy border border-navy-border">
                  <div className="font-display text-2xl font-bold text-coral">6</div>
                  <div className="text-[11px] text-ivory/65">Audit Tracks</div>
                </div>
                <div className="p-3 rounded-lg bg-navy border border-navy-border">
                  <div className="font-display text-2xl font-bold text-blue">100%</div>
                  <div className="text-[11px] text-ivory/65">Free Access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-Pillar Institutional Architecture (Light) */}
      <section className={`bg-ivory text-navy border-b border-navy/10 ${compact ? "p-6" : "p-8 sm:p-14"}`}>
        <div className="space-y-5">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            Platform Architecture
          </div>
          <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"}`}>
            {[
              { title: "Soft Skills & Stage", desc: "Fluency batches, Turncoat debates, Theatre & Core Community." },
              { title: "Hard Skills & Careers", desc: "Mind Nutrients (AI & Valuation), LinkedIn Branding, Professionals." },
              { title: "Execution & Startups", desc: "Pan-India Live Audits, Blueprint Syndicate, Start-Up Group." },
              { title: "Wellness & Global", desc: "Connect Circle, InteractUp Social, International Monthly Meets." },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl bg-white border border-navy/10 p-5 space-y-2"
              >
                <h3 className="font-display font-bold text-base text-navy">
                  {pillar.title}
                </h3>
                <p className="text-xs text-navy/70 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: University & Corporate Collaboration Bar (Dark) */}
      <section className={`bg-navy text-ivory ${compact ? "p-6" : "p-8 sm:p-12"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
              New Delhi Edition &bull; Pan-India Audits
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              University Immersion &amp; Corporate Field Execution
            </h3>
          </div>
          <Link
            href="/campus"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline shrink-0"
          >
            <span>View Institutional Deck</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   MAIN COMPARISON WORKSPACE
   ============================================================================ */
export function PreviewDirectionsClient() {
  const [selectedDir, setSelectedDir] = useState<DirectionKey>("all");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const isMobileFrame = viewport === "mobile";

  return (
    <div className="bg-ivory-muted min-h-screen text-navy">
      {/* Sticky Comparison Toolbar */}
      <div className="sticky top-16 sm:top-18 z-40 bg-white/95 backdrop-blur border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-navy/60 mr-1">
              Compare:
            </span>
            {(
              [
                { id: "all", label: "Side-by-Side (A / B / C)", icon: Columns3 },
                { id: "A", label: "A: Premium Editorial" },
                { id: "B", label: "B: Interactive Youth" },
                { id: "C", label: "C: Global Platform" },
              ] as const
            ).map((item) => {
              const active = selectedDir === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDir(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? "bg-navy text-lime"
                      : "bg-ivory text-navy/80 hover:bg-navy/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-pressed={viewport === "desktop"}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                viewport === "desktop"
                  ? "bg-blue text-ivory"
                  : "bg-ivory text-navy/75"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-pressed={viewport === "mobile"}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                viewport === "mobile"
                  ? "bg-blue text-ivory"
                  : "bg-ivory text-navy/75"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile (390px)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rendered Alternatives */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {selectedDir === "all" && (
          <div
            className={`grid gap-8 ${
              isMobileFrame
                ? "grid-cols-1 md:grid-cols-3 justify-items-center"
                : "grid-cols-1 xl:grid-cols-3"
            }`}
          >
            <div className={isMobileFrame ? "w-[390px] max-w-full" : "w-full"}>
              <DirectionAPreview compact />
            </div>
            <div className={isMobileFrame ? "w-[390px] max-w-full" : "w-full"}>
              <DirectionBPreview compact />
            </div>
            <div className={isMobileFrame ? "w-[390px] max-w-full" : "w-full"}>
              <DirectionCPreview compact />
            </div>
          </div>
        )}

        {selectedDir === "A" && (
          <div className={isMobileFrame ? "w-[390px] max-w-full mx-auto" : "max-w-6xl mx-auto"}>
            <DirectionAPreview compact={isMobileFrame} />
          </div>
        )}

        {selectedDir === "B" && (
          <div className={isMobileFrame ? "w-[390px] max-w-full mx-auto" : "max-w-6xl mx-auto"}>
            <DirectionBPreview compact={isMobileFrame} />
          </div>
        )}

        {selectedDir === "C" && (
          <div className={isMobileFrame ? "w-[390px] max-w-full mx-auto" : "max-w-6xl mx-auto"}>
            <DirectionCPreview compact={isMobileFrame} />
          </div>
        )}
      </div>
    </div>
  );
}
