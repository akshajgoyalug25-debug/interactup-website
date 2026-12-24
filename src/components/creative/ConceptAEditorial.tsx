"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mic, Compass, MapPin } from "lucide-react";
import { BlurText } from "@/components/ui/blur-text";
import { Tilt } from "@/components/ui/tilt";
import { Magnetic } from "@/components/ui/magnetic";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { EcosystemNodeGraph } from "@/components/creative/EcosystemNodeGraph";
import { LIVE_PROJECT_TRACKS } from "@/data/interactup";

export function ConceptAEditorial({ compact = false }: { compact?: boolean }) {
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const activeProject = LIVE_PROJECT_TRACKS[selectedProjectIdx];

  return (
    <div className="bg-ivory text-navy overflow-hidden">
      {/* 1. IMMERSIVE EDITORIAL HERO (IVORY) */}
      <section className={`border-b border-navy/10 ${compact ? "px-5 py-10" : "px-6 sm:px-10 lg:px-16 py-16 sm:py-24"}`}>
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-navy/60 font-semibold">
            <span>InteractUp &mdash; Concept A: Immersive Editorial</span>
            <span>6,000+ Members &bull; 45+ Campuses &bull; 100% Free</span>
          </div>

          <div className={`grid gap-10 items-end ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={compact ? "space-y-6" : "lg:col-span-8 space-y-7"}>
              <h1 className={`font-display font-bold tracking-tight leading-[0.94] ${compact ? "text-4xl" : "text-5xl sm:text-7xl lg:text-[5.5rem]"}`}>
                <BlurText text="Beyond connections." delay={70} />
                <span className="block font-editorial italic font-normal text-blue mt-2">
                  Accelerating youth potential.
                </span>
              </h1>
              <p className="text-base sm:text-xl text-navy/75 max-w-2xl leading-relaxed">
                A global public speaking, debate, and real-world execution
                movement where students, working professionals, and founders
                conquer stage fear and ship live work together.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Magnetic intensity={0.25}>
                  <Link
                    href="/join"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-navy text-ivory font-display font-semibold text-sm hover:bg-navy-light transition-colors"
                  >
                    <span>Join the Movement</span>
                    <ArrowUpRight className="w-4 h-4 text-lime" aria-hidden="true" />
                  </Link>
                </Magnetic>
                <Link
                  href="/speaker-booth"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-navy/25 text-navy font-display font-medium text-sm hover:border-navy transition-colors"
                >
                  <Mic className="w-4 h-4 text-coral" aria-hidden="true" />
                  <span>30s Speaker Booth</span>
                </Link>
              </div>
            </div>

            {/* Layered 3-Image Editorial Collage */}
            <div className={compact ? "" : "lg:col-span-4"}>
              <Tilt rotationFactor={8} className="relative">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-navy/15 shadow-xl">
                  <Image
                    src="/images/interactup-speaker-closeup.jpg"
                    alt="Editorial portrait of a young speaker at a podium"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-ivory">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-lime font-bold">
                      Editorial Visual (AI-Generated)
                    </div>
                    <div className="font-editorial italic text-xl mt-0.5">
                      Stage presence, built together.
                    </div>
                  </div>
                </div>
              </Tilt>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE INTERACTUP MOVEMENT (DARK NAVY + INFINITE MARQUEE) */}
      <section className="bg-navy text-ivory border-b border-navy-border">
        <div className="py-5 border-b border-navy-border bg-lime text-navy">
          <InfiniteSlider speed={45} gap={36}>
            {[
              "PUBLIC SPEAKING",
              "TURNCOAT DEBATES",
              "PAN-INDIA LIVE AUDITS",
              "MIND NUTRIENTS",
              "BLUEPRINT SYNDICATE",
              "CONNECT CIRCLE",
              "INTERACTUP INTERNATIONAL",
            ].map((item) => (
              <span
                key={item}
                className="font-display font-bold text-sm sm:text-base tracking-[0.16em] uppercase whitespace-nowrap"
              >
                {item} &bull;
              </span>
            ))}
          </InfiniteSlider>
        </div>

        <div className={`mx-auto max-w-7xl ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20 sm:py-28"}`}>
          <div className={`grid gap-10 items-center ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={compact ? "" : "lg:col-span-5"}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-navy-border">
                <Image
                  src="/images/interactup-stage.jpg"
                  alt="Interactive youth speaking circle"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className={`space-y-6 ${compact ? "" : "lg:col-span-7"}`}>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                01 &mdash; The Movement
              </span>
              <h2 className={`font-editorial italic font-normal leading-[1.08] ${compact ? "text-3xl" : "text-3xl sm:text-5xl"}`}>
                &ldquo;From hesitant first speeches to leading Pan-India
                execution cohorts across 45+ campuses.&rdquo;
              </h2>
              <p className="text-ivory/75 text-base sm:text-lg leading-relaxed max-w-xl">
                Students across Engineering, Medical, Law, Management, Commerce,
                and Arts practice alongside working professionals and startup
                builders—completely free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE 13 ECOSYSTEMS INTERACTIVE NODE EXPERIENCE (DARK NAVY) */}
      <section className={`bg-navy text-ivory border-b border-navy-border ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
              02 &mdash; Interactive Ecosystem Network
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              13 ecosystems,{" "}
              <span className="font-editorial italic font-normal text-lime">
                one living graph.
              </span>
            </h2>
          </div>
          <EcosystemNodeGraph compact={compact} />
        </div>
      </section>

      {/* 4. LIVE PROJECTS EDITORIAL LAYERED SHOWCASE (LIGHT IVORY) */}
      <section className={`bg-ivory text-navy ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
                03 &mdash; Real-World Execution
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold">
                Pan-India Live Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-blue"
            >
              <span>All 6 Tracks</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className={`grid gap-8 items-center ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`relative aspect-[16/10] rounded-2xl overflow-hidden border border-navy/15 ${compact ? "" : "lg:col-span-6"}`}>
              <Image
                src="/images/interactup-projects.jpg"
                alt="Editorial workspace for live project execution"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-ivory space-y-2">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-lime">
                  {activeProject.status}
                </div>
                <div className="font-display text-2xl font-bold">
                  {activeProject.title}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.cities.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-navy/80 text-[11px]"
                    >
                      <MapPin className="w-3 h-3 text-coral" aria-hidden="true" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`space-y-4 ${compact ? "" : "lg:col-span-6"}`}>
              <p className="text-base text-navy/80 leading-relaxed">
                {activeProject.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {LIVE_PROJECT_TRACKS.map((track, idx) => (
                  <button
                    key={track.key}
                    type="button"
                    onClick={() => setSelectedProjectIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                      idx === selectedProjectIdx
                        ? "bg-navy text-lime"
                        : "bg-white border border-navy/15 text-navy/75 hover:border-navy"
                    }`}
                  >
                    {track.title}
                  </button>
                ))}
              </div>
              <div className="pt-4">
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-blue text-ivory font-display font-semibold text-sm"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Opportunities</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
