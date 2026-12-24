"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mic, Sparkles } from "lucide-react";
import { ParticleField } from "@/components/ui/particle-field";
import RotatingText from "@/components/ui/rotating-text";
import { TextScramble } from "@/components/ui/text-scramble";
import { Magnetic } from "@/components/ui/magnetic";
import { BorderBeam } from "@/components/ui/border-beam";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Tilt } from "@/components/ui/tilt";
import { EcosystemNodeGraph } from "@/components/creative/EcosystemNodeGraph";
import { ECOSYSTEMS } from "@/data/interactup";

export function ConceptBYouthMovement({ compact = false }: { compact?: boolean }) {
  const [selectedGoal, setSelectedGoal] = useState<"speaking" | "audits" | "startups" | "global">("speaking");

  const goalMatches = {
    speaking: {
      title: "Fluency Batches + 30s Speaker Booth",
      ecosystems: ["fluency-weekend-sessions", "theatre-group", "core-student-community"],
      desc: "Crush stage fear in supportive small groups, Turncoat debates, and 30-second impromptu drills.",
    },
    audits: {
      title: "Pan-India Live Audits & Research",
      ecosystems: ["live-projects", "mind-nutrients"],
      desc: "Execute Mystery Audits, Stock Audits, and Fixed Asset Audits across 45+ Indian cities.",
    },
    startups: {
      title: "Blueprint Syndicate + Start-Up Group",
      ecosystems: ["blueprint-syndicate", "startup-group"],
      desc: "Test MVPs, build unit economics, and pitch at InteractUp Startup Summits.",
    },
    global: {
      title: "InteractUp International + Connect Circle",
      ecosystems: ["interactup-international", "connect-circle"],
      desc: "Join monthly cross-border youth meets and zero-ego peer friendships worldwide.",
    },
  }[selectedGoal];

  return (
    <div className="bg-navy text-ivory overflow-hidden">
      {/* 1. EXPERIMENTAL YOUTH MOVEMENT HERO */}
      <section className={`relative border-b border-navy-border overflow-hidden ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20 sm:py-28"}`}>
        <ParticleField className="absolute inset-0 w-full h-full" count={compact ? 24 : 52} />

        <div className="relative z-10 mx-auto max-w-7xl space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TextScramble
              as="span"
              className="text-xs font-bold uppercase tracking-[0.2em] text-lime"
            >
              CONCEPT B // EXPERIMENTAL YOUTH MOVEMENT
            </TextScramble>
            <span className="px-3 py-1 rounded-full bg-navy-light border border-navy-border text-xs font-semibold text-ivory/80">
              6,000+ Members &bull; 45+ Campuses
            </span>
          </div>

          <div className="space-y-6 max-w-5xl">
            <h1 className={`font-display font-bold tracking-tight leading-[0.98] ${compact ? "text-4xl" : "text-5xl sm:text-7xl lg:text-[5.25rem]"}`}>
              A living youth ecosystem to{" "}
              <span className="inline-block mt-2">
                <RotatingText
                  texts={[
                    "speak fearlessly.",
                    "ship live audits.",
                    "test bold startups.",
                    "find your circle.",
                  ]}
                  mainClassName="px-4 py-1.5 rounded-2xl bg-lime text-navy font-display font-bold overflow-hidden inline-flex"
                  rotationInterval={2400}
                />
              </span>
            </h1>

            <p className="text-base sm:text-xl text-ivory/80 max-w-2xl leading-relaxed">
              Built for students across every stream, working professionals, and
              founders who refuse to learn only from slides. 100% free,
              pan-India, and global.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic intensity={0.3}>
              <Link
                href="/speaker-booth"
                className="relative inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-lime text-navy font-display font-bold text-sm sm:text-base overflow-hidden"
              >
                <BorderBeam size={60} duration={5} colorFrom="#101827" colorTo="#5267FF" />
                <Mic className="w-4 h-4 relative z-10" aria-hidden="true" />
                <span className="relative z-10">Start 30s Speaker Booth</span>
              </Link>
            </Magnetic>
            <Link
              href="/join"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl border border-navy-border bg-navy-light/70 text-ivory font-display font-semibold text-sm sm:text-base hover:border-lime transition-colors"
            >
              <span>Join Free Community</span>
              <ArrowRight className="w-4 h-4 text-lime" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COMMUNITY MOVEMENT GALLERY & DUAL MARQUEE (IVORY) */}
      <section className="bg-ivory text-navy border-b border-navy/10">
        <div className="bg-navy text-lime py-3.5 border-b border-navy-border">
          <InfiniteSlider speed={55} gap={32}>
            {ECOSYSTEMS.map((eco) => (
              <span
                key={eco.slug}
                className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] whitespace-nowrap"
              >
                {eco.name} &bull;
              </span>
            ))}
          </InfiniteSlider>
        </div>

        <div className={`mx-auto max-w-7xl ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
          <div className={`grid gap-8 items-center ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`space-y-5 ${compact ? "" : "lg:col-span-5"}`}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral text-navy text-xs font-bold uppercase tracking-[0.12em]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>The Youth Movement</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.02]">
                Real friendships.{" "}
                <span className="font-editorial italic font-normal text-blue">
                  Zero-ego
                </span>{" "}
                growth.
              </h2>
              <p className="text-base text-navy/75 leading-relaxed">
                From Connect Circles that beat isolation to Mind Nutrients peer
                teaching sprints and 45+ campus chapters—InteractUp feels like a
                creative studio for your twenties.
              </p>
            </div>

            {/* Overlapping 2-Image Collage */}
            <div className={`grid grid-cols-12 gap-4 items-center ${compact ? "" : "lg:col-span-7"}`}>
              <div className="col-span-7">
                <Tilt rotationFactor={6}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-navy/15 shadow-lg">
                    <Image
                      src="/images/interactup-community-wide.jpg"
                      alt="Students collaborating and debating in a sunlit courtyard"
                      fill
                      sizes="(max-width: 1024px) 60vw, 35vw"
                      className="object-cover"
                    />
                  </div>
                </Tilt>
              </div>
              <div className="col-span-5 -mt-8">
                <Tilt rotationFactor={8}>
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-navy shadow-xl">
                    <Image
                      src="/images/interactup-speaker-closeup.jpg"
                      alt="Close-up of a young speaker on stage"
                      fill
                      sizes="(max-width: 1024px) 40vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </Tilt>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE 13 ECOSYSTEMS INTERACTIVE GRAPH (DARK NAVY) */}
      <section className={`bg-navy text-ivory border-b border-navy-border ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
              Interactive Ecosystem Constellation
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              Click any node to explore the 13 ecosystems
            </h2>
          </div>
          <EcosystemNodeGraph compact={compact} />
        </div>
      </section>

      {/* 4. INTERACTIVE FIND YOUR CIRCLE DISCOVERY (IVORY) */}
      <section className={`bg-ivory text-navy ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
              Interactive Discovery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Pick what you want to unlock first
            </h2>
          </div>

          <div className={`grid gap-6 items-start ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`grid grid-cols-2 gap-3 ${compact ? "" : "lg:col-span-5"}`}>
              {(
                [
                  { id: "speaking", label: "Conquer Stage Fear" },
                  { id: "audits", label: "Ship Live Audits" },
                  { id: "startups", label: "Test Startup Ideas" },
                  { id: "global", label: "Global Circles" },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGoal(g.id)}
                  className={`p-5 rounded-2xl border text-left font-display font-bold text-sm sm:text-base transition-all ${
                    selectedGoal === g.id
                      ? "bg-navy text-lime border-navy scale-[1.02]"
                      : "bg-white text-navy border-navy/15 hover:border-navy"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className={`relative rounded-3xl bg-navy text-ivory p-7 sm:p-9 space-y-4 overflow-hidden ${compact ? "" : "lg:col-span-7"}`}>
              <BorderBeam size={80} duration={7} colorFrom="#C6F36A" colorTo="#FF815F" />
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-lime">
                Matched Pathway
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                {goalMatches.title}
              </h3>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                {goalMatches.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {goalMatches.ecosystems.map((slug) => {
                  const eco = ECOSYSTEMS.find((e) => e.slug === slug);
                  if (!eco) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/ecosystem/${slug}`}
                      className="px-3.5 py-2 rounded-xl bg-navy-light border border-navy-border text-xs font-semibold text-lime hover:border-lime"
                    >
                      {eco.name} &rarr;
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
