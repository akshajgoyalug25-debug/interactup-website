"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  ECOSYSTEMS,
  type Ecosystem,
  type EcosystemCategory,
} from "@/data/interactup";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const CATEGORIES: { id: "all" | EcosystemCategory; label: string }[] = [
  { id: "all", label: "All (13)" },
  { id: "soft", label: "Soft Skills & Stage" },
  { id: "hard", label: "Hard Skills & Careers" },
  { id: "exec", label: "Execution & Startups" },
  { id: "community", label: "Wellness & Global" },
];

// Helper to retrieve an ecosystem along with its official 1-based index
function getIndexedEco(slug: string): { eco: Ecosystem; num: string } | null {
  const idx = ECOSYSTEMS.findIndex((e) => e.slug === slug);
  if (idx === -1) return null;
  return { eco: ECOSYSTEMS[idx], num: String(idx + 1).padStart(2, "0") };
}

export function EcosystemExplorerClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<"all" | EcosystemCategory>("all");
  const [query, setQuery] = useState("");

  const isFiltered = category !== "all" || query.trim().length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ECOSYSTEMS.map((eco, idx) => ({
      eco,
      num: String(idx + 1).padStart(2, "0"),
    })).filter(({ eco }) => {
      const matchesCat = category === "all" || eco.category === category;
      const matchesQuery =
        !q ||
        eco.name.toLowerCase().includes(q) ||
        eco.kicker.toLowerCase().includes(q) ||
        eco.summary.toLowerCase().includes(q) ||
        eco.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  // Visual Scene Groups (preserving all 13 verified ecosystems)
  const sceneCommunity = useMemo(
    () =>
      ["core-student-community", "connect-circle", "interactup-social"]
        .map(getIndexedEco)
        .filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const sceneLearning = useMemo(
    () =>
      [
        "fluency-weekend-sessions",
        "mind-nutrients",
        "linkedin-personal-branding",
      ]
        .map(getIndexedEco)
        .filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const sceneLeadership = useMemo(
    () =>
      ["inspire-talk", "theatre-group"]
        .map(getIndexedEco)
        .filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const sceneProjects = useMemo(
    () =>
      ["live-projects", "blueprint-syndicate", "startup-group"]
        .map(getIndexedEco)
        .filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const sceneGlobal = useMemo(
    () =>
      ["interactup-professionals", "interactup-international"]
        .map(getIndexedEco)
        .filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // 01. Hero entrance
      gsap.from("[data-mosaic-hero]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
      });

      if (!isFiltered) {
        // SCENE A: Image Expansion (cropped inset -> full width) + Floating Numerals
        const expandWrap = root.querySelector<HTMLElement>(".mosaic-expand-wrap");
        const expandImg = root.querySelector<HTMLElement>(".mosaic-expand-img");
        if (expandWrap && expandImg) {
          gsap.fromTo(
            expandWrap,
            { clipPath: "inset(10% 16% 10% 16%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: expandWrap,
                start: "top 92%",
                end: "top 32%",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            }
          );
          gsap.fromTo(
            expandImg,
            { scale: 1.15 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: expandWrap,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // SCENE B: Dual-Speed Layered Overlapping Plates
        const layerBack = root.querySelector<HTMLElement>(".mosaic-layer-back");
        const layerFront = root.querySelector<HTMLElement>(".mosaic-layer-front");
        const layerFrontImg = root.querySelector<HTMLElement>(".mosaic-layer-front-img");
        if (layerBack) {
          gsap.fromTo(
            layerBack,
            { yPercent: -5 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: ".mosaic-scene-b",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
        if (layerFront && layerFrontImg) {
          gsap.fromTo(
            layerFront,
            { clipPath: "inset(35% 0% 0% 0%)", yPercent: 8 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              yPercent: -6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".mosaic-scene-b",
                start: "top 88%",
                end: "bottom 35%",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            }
          );
          gsap.fromTo(
            layerFrontImg,
            { scale: 1.14 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: ".mosaic-scene-b",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // SCENE C: Full-Bleed Atmospheric Stage Parallax
        const stageBg = root.querySelector<HTMLElement>(".mosaic-stage-bg");
        if (stageBg) {
          gsap.fromTo(
            stageBg,
            { scale: 1.14, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: ".mosaic-scene-c",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // SCENE D: Stepped Wipe Reveal + Scale
        const projWrap = root.querySelector<HTMLElement>(".mosaic-proj-wrap");
        const projImg = root.querySelector<HTMLElement>(".mosaic-proj-img");
        if (projWrap && projImg) {
          gsap.fromTo(
            projWrap,
            { clipPath: "inset(0% 0% 0% 34%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: projWrap,
                start: "top 92%",
                end: "top 40%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
          gsap.fromTo(
            projImg,
            { scale: 1.12 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: projWrap,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // SCENE E: Counter-Parallax Plates
        const globalLeft = root.querySelector<HTMLElement>(".mosaic-global-left");
        const globalRight = root.querySelector<HTMLElement>(".mosaic-global-right");
        if (globalLeft && globalRight) {
          gsap.fromTo(
            globalLeft,
            { yPercent: 5 },
            {
              yPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: ".mosaic-scene-e",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
          gsap.fromTo(
            globalRight,
            { yPercent: -5 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: ".mosaic-scene-e",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }

      // Independent Kinetic Numerals (move at different speed from titles)
      gsap.utils.toArray<HTMLElement>("[data-mosaic-num]").forEach((numEl) => {
        gsap.fromTo(
          numEl,
          { y: 24, opacity: 0.25 },
          {
            y: -14,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: numEl,
              start: "top 94%",
              end: "top 35%",
              scrub: 0.4,
            },
          }
        );
      });

      // Kinetic Titles entering from alternating directions
      gsap.utils.toArray<HTMLElement>("[data-mosaic-title]").forEach((titleEl, i) => {
        const dir = i % 2 === 0 ? -26 : 26;
        gsap.fromTo(
          titleEl,
          { x: dir, opacity: 0.15 },
          {
            x: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: titleEl,
              start: "top 94%",
              end: "top 58%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Closing section scale
      const closingImg = root.querySelector<HTMLElement>(".mosaic-closing-img");
      if (closingImg) {
        gsap.fromTo(
          closingImg,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".mosaic-closing-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-mosaic-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });
    }, root);

    return () => {
      cleanupSync();
      ctx.revert();
    };
  }, [isFiltered]);

  const scrollToMosaic = () => {
    const el = document.getElementById("ecosystem-mosaic");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          HERO — ONE COMMUNITY. THIRTEEN ECOSYSTEMS.
          ===================================================================== */}
      <section className="relative border-b border-[#323232] pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
        >
          <Image
            src="/images/interactup-community-wide.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover grayscale contrast-[1.15]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.45)_50%,#0a0a0a_100%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 space-y-12 lg:space-y-16">
          <div
            data-mosaic-hero
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#323232] pb-4 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="text-[#a58a68]">
              01 / Kinetic Editorial Mosaic
            </span>
            <span className="text-[#818181]">
              13 Ecosystems &middot; 5 Visual Scenes
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1
              data-mosaic-hero
              className="lg:col-span-8 font-display font-medium tracking-[-0.035em] leading-[1.0] text-white text-[clamp(2.5rem,6.4vw,6.25rem)]"
            >
              ONE COMMUNITY.
              <br />
              THIRTEEN ECOSYSTEMS.
            </h1>

            <div className="lg:col-span-4 space-y-6 lg:pb-2">
              <p
                data-mosaic-hero
                className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[40ch]"
              >
                Different interests. Different ambitions. One connected
                community creating opportunities to learn, lead and build
                together.
              </p>

              <div data-mosaic-hero className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToMosaic}
                  className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                >
                  <span>Explore the Mosaic</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-2 border border-[#525252] text-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  <span>Find Your Circle</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div
            id="ecosystem-mosaic"
            data-mosaic-hero
            className="border-t border-[#323232] pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter ecosystems by category"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors ${
                      active
                        ? "bg-white text-[#0a0a0a] border-white font-medium"
                        : "bg-transparent text-[#818181] border-[#323232] hover:border-[#525252] hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="ecosystem-search" className="sr-only">
                Search ecosystems
              </label>
              <Search
                className="w-4 h-4 text-[#818181] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="ecosystem-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AI, speaking, audits, startups..."
                className="w-full pl-6 pr-2 py-2.5 bg-transparent border-b border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FILTERED SEARCH RESULTS VIEW (WHEN USER FILTERS OR SEARCHES)
          ===================================================================== */}
      {isFiltered ? (
        <section className="py-16 sm:py-24 border-b border-[#323232]">
          <div className="mx-auto max-w-[1440px] px-5 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#818181]">
              <span>
                Showing {filtered.length} of {ECOSYSTEMS.length} Ecosystems
              </span>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="text-white border-b border-white pb-0.5"
              >
                Reset to full mosaic
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="py-16 text-center border-y border-[#323232] space-y-4">
                <p className="font-display text-2xl text-white">
                  No ecosystems match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setQuery("");
                  }}
                  className="bg-white text-[#0a0a0a] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium"
                >
                  Show all 13 ecosystems
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#323232] border-y border-[#323232]">
                {filtered.map(({ eco, num }) => (
                  <Link
                    key={eco.slug}
                    href={`/ecosystem/${eco.slug}`}
                    className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline hover:bg-[#10100f] px-3 transition-colors"
                  >
                    <span className="lg:col-span-1 font-display text-3xl text-[#a58a68]">
                      {num}
                    </span>
                    <div className="lg:col-span-4 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
                        {eco.categoryLabel} &middot; {eco.kicker}
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
                        {eco.name}
                      </h2>
                    </div>
                    <p className="lg:col-span-5 text-sm text-[#818181] leading-relaxed">
                      {eco.description}
                    </p>
                    <div className="lg:col-span-2 flex lg:justify-end items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* =================================================================
              SCENE A — COMMUNITY & CONNECTION (IMAGE EXPANSION + KINETIC SPLIT)
              Core Student Community (01), Connect Circle (11), InteractUp Social (12)
              ================================================================= */}
          <section className="py-20 sm:py-32 border-b border-[#323232]">
            <div className="mx-auto max-w-[1440px] px-5 space-y-16 sm:space-y-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                    Scene 01 / Community &amp; Connection
                  </div>
                  <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-white text-[clamp(2.25rem,4.6vw,4.25rem)]">
                    Where strangers become peers, friends, and civic builders.
                  </h2>
                </div>
                <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
                  Three foundational ecosystems anchor InteractUp&apos;s human
                  backbone—uniting students across streams, high-trust Connect
                  Circles, and school outreach drives.
                </p>
              </div>

              {/* Expanding Cropped Editorial Frame */}
              <figure className="space-y-3">
                <div className="mosaic-expand-wrap relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden border border-[#323232] bg-[#141413]">
                  <Image
                    src="/images/interactup-community-wide.jpg"
                    alt="Illustrative editorial visual representing student community and peer connection"
                    fill
                    sizes="100vw"
                    className="mosaic-expand-img object-cover grayscale contrast-[1.08]"
                  />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                  <span>Core Student Community &middot; Connect Circle &middot; InteractUp Social</span>
                  <span>Illustrative editorial visual</span>
                </figcaption>
              </figure>

              {/* Asymmetric Kinetic Ecosystem Rows */}
              <div className="divide-y divide-[#323232] border-y border-[#323232]">
                {sceneCommunity.map(({ eco, num }) => (
                  <div
                    key={eco.slug}
                    className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  >
                    <div
                      data-mosaic-num
                      className="lg:col-span-2 font-display text-6xl sm:text-7xl font-medium tracking-[-0.05em] text-[#a58a68] leading-none"
                    >
                      {num}
                    </div>
                    <div className="lg:col-span-5 space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
                        {eco.kicker} &middot; {eco.access}
                      </div>
                      <h3
                        data-mosaic-title
                        className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white"
                      >
                        {eco.name}
                      </h3>
                    </div>
                    <div className="lg:col-span-5 space-y-4">
                      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                        {eco.description}
                      </p>
                      <Link
                        href={`/ecosystem/${eco.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white border-b border-white pb-0.5 hover:text-[#a58a68] hover:border-[#a58a68] transition-colors"
                      >
                        <span>Explore {eco.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =================================================================
              SCENE B — LEARNING & COMMUNICATION (LAYERED OVERLAPPING PLATES)
              Fluency & Weekend Sessions (03), Mind Nutrients (04), LinkedIn Personal Branding (08)
              ================================================================= */}
          <section className="mosaic-scene-b py-24 sm:py-36 border-b border-[#323232]">
            <div className="mx-auto max-w-[1440px] px-5 space-y-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Overlapping Dual-Speed Visual Composition */}
                <div className="lg:col-span-6 relative pb-12 sm:pb-16 lg:pb-20">
                  <div className="mosaic-layer-back relative aspect-[4/4.6] w-[82%] overflow-hidden border border-[#323232] bg-[#141413]">
                    <Image
                      src="/images/interactup-speaker-closeup.jpg"
                      alt="Illustrative editorial portrait representing speaking fluency and personal branding"
                      fill
                      sizes="(max-width: 1024px) 82vw, 40vw"
                      className="object-cover object-top grayscale contrast-[1.12]"
                    />
                  </div>

                  <div className="mosaic-layer-front absolute right-0 bottom-0 w-[56%] aspect-[4/3] overflow-hidden border border-[#525252] bg-[#0a0a0a] shadow-2xl">
                    <Image
                      src="/images/interactup-projects.jpg"
                      alt="Illustrative editorial visual representing Mind Nutrients peer hard-skill sessions"
                      fill
                      sizes="(max-width: 1024px) 56vw, 28vw"
                      className="mosaic-layer-front-img object-cover grayscale contrast-[1.08]"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#0a0a0a]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/75">
                      Illustrative visuals
                    </div>
                  </div>
                </div>

                {/* Editorial Narrative & 3 Ecosystems */}
                <div className="lg:col-span-6 space-y-10">
                  <div className="space-y-3">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                      Scene 02 / Learning &amp; Communication
                    </div>
                    <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2rem,4vw,3.5rem)]">
                      Voice, sharp thinking, and visible craft.
                    </h2>
                  </div>

                  <div className="divide-y divide-[#323232] border-y border-[#323232]">
                    {sceneLearning.map(({ eco, num }) => (
                      <div key={eco.slug} className="py-7 space-y-3">
                        <div className="flex items-baseline justify-between gap-4">
                          <span
                            data-mosaic-num
                            className="font-display text-3xl sm:text-4xl font-medium text-[#a58a68]"
                          >
                            {num}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181]">
                            {eco.cadence}
                          </span>
                        </div>
                        <h3
                          data-mosaic-title
                          className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white"
                        >
                          {eco.name}
                        </h3>
                        <p className="text-sm text-[#818181] leading-relaxed">
                          {eco.description}
                        </p>
                        <Link
                          href={`/ecosystem/${eco.slug}`}
                          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors"
                        >
                          <span>Explore {eco.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              SCENE C — LEADERSHIP & CREATIVE EXPRESSION (FULL-BLEED STAGE)
              InspireTalk (Leadership) (06), Theatre Group (07)
              ================================================================= */}
          <section className="mosaic-scene-c relative min-h-[105vh] bg-[#0a0a0a] text-white overflow-hidden flex items-stretch border-b border-[#323232]">
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/images/interactup-stage.jpg"
                alt="Illustrative monochrome stage photograph representing InspireTalk and Theatre Group"
                fill
                sizes="100vw"
                className="mosaic-stage-bg object-cover grayscale contrast-[1.14] brightness-[0.55] will-change-transform"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.42)_50%,#0a0a0a_100%)]"
            />

            <div className="relative z-[2] mx-auto w-full max-w-[1440px] px-5 py-28 sm:py-36 flex flex-col justify-between gap-20">
              <div className="space-y-3 max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                  Scene 03 / Leadership &amp; Creative Expression
                </div>
                <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-white text-[clamp(2.25rem,4.8vw,4.5rem)]">
                  Command the room. Shape the story.
                </h2>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                  Illustrative editorial stage visual
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                {sceneLeadership.map(({ eco, num }) => (
                  <div
                    key={eco.slug}
                    className="border-t border-[#525252] pt-6 space-y-4 backdrop-blur-[2px] bg-[#0a0a0a]/45 p-6 sm:p-8"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        data-mosaic-num
                        className="font-display text-5xl font-medium text-[#a58a68]"
                      >
                        {num}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        {eco.kicker}
                      </span>
                    </div>
                    <h3
                      data-mosaic-title
                      className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white"
                    >
                      {eco.name}
                    </h3>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {eco.description}
                    </p>
                    <Link
                      href={`/ecosystem/${eco.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white border-b border-white pb-0.5 hover:text-[#a58a68] hover:border-[#a58a68] transition-colors"
                    >
                      <span>Explore {eco.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =================================================================
              SCENE D — PROJECTS & ENTREPRENEURSHIP (STEPPED HORIZONTAL WIPE)
              Live Projects (05), Blueprint Syndicate (09), Start-Up Group (10)
              ================================================================= */}
          <section className="py-24 sm:py-36 border-b border-[#323232]">
            <div className="mx-auto max-w-[1440px] px-5 space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                    Scene 04 / Projects &amp; Entrepreneurship
                  </div>
                  <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2.25rem,4.4vw,4rem)]">
                    Real-world audits, prototypes, and venture testing grounds.
                  </h2>
                </div>
                <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
                  Execution-driven ecosystems connecting student operators and
                  early founders directly with live field work and startup
                  arenas.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <figure className="lg:col-span-7 space-y-3">
                  <div className="mosaic-proj-wrap relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]">
                    <Image
                      src="/images/interactup-projects.jpg"
                      alt="Illustrative editorial visual representing Live Projects and Blueprint Syndicate"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="mosaic-proj-img object-cover grayscale contrast-[1.08]"
                    />
                  </div>
                  <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                    <span>Audits, MVP prototyping &amp; startup summits</span>
                    <span>Illustrative editorial visual</span>
                  </figcaption>
                </figure>

                <div className="lg:col-span-5 divide-y divide-[#323232] border-y border-[#323232]">
                  {sceneProjects.map(({ eco, num }) => (
                    <div key={eco.slug} className="py-7 space-y-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <span
                          data-mosaic-num
                          className="font-display text-4xl font-medium text-[#a58a68]"
                        >
                          {num}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181]">
                          {eco.access}
                        </span>
                      </div>
                      <h3
                        data-mosaic-title
                        className="font-display text-2xl sm:text-3xl font-medium text-white"
                      >
                        {eco.name}
                      </h3>
                      <p className="text-sm text-[#818181] leading-relaxed">
                        {eco.description}
                      </p>
                      <Link
                        href={`/ecosystem/${eco.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors"
                      >
                        <span>Explore {eco.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              SCENE E — PROFESSIONAL & GLOBAL GROWTH (COUNTER-PARALLAX PLATES)
              InteractUp Professionals (02), InteractUp International (13)
              ================================================================= */}
          <section className="mosaic-scene-e py-24 sm:py-36 border-b border-[#323232]">
            <div className="mx-auto max-w-[1440px] px-5 space-y-16">
              <div className="space-y-3 max-w-3xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                  Scene 05 / Professional &amp; Global Growth
                </div>
                <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2.25rem,4.4vw,4rem)]">
                  From city domain circles to cross-border monthly meets.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {sceneGlobal.map(({ eco, num }, i) => (
                  <div
                    key={eco.slug}
                    className={`lg:col-span-6 ${
                      i === 0 ? "mosaic-global-left" : "mosaic-global-right lg:mt-20"
                    } border border-[#323232] bg-[#0e0e0d] p-7 sm:p-10 space-y-6`}
                  >
                    <div className="flex items-baseline justify-between border-b border-[#323232] pb-4">
                      <span
                        data-mosaic-num
                        className="font-display text-5xl font-medium text-[#a58a68]"
                      >
                        {num}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
                        {eco.cadence}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                        {eco.kicker}
                      </div>
                      <h3
                        data-mosaic-title
                        className="font-display text-3xl sm:text-4xl font-medium text-white"
                      >
                        {eco.name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#818181] leading-relaxed">
                        {eco.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 border-t border-[#323232] pt-4">
                      {eco.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-baseline gap-2 text-xs text-white/80"
                        >
                          <span
                            className="font-mono text-[10px] text-[#a58a68]"
                            aria-hidden="true"
                          >
                            &mdash;
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/ecosystem/${eco.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white border-b border-white pb-0.5 hover:text-[#a58a68] hover:border-[#a58a68] transition-colors"
                    >
                      <span>Explore {eco.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          CLOSING SECTION — THERE IS A PLACE FOR EVERY AMBITION.
          ===================================================================== */}
      <section className="mosaic-closing-section relative py-28 sm:py-36 overflow-hidden">
        <Image
          src="/images/interactup-projects.jpg"
          alt=""
          fill
          sizes="100vw"
          className="mosaic-closing-img object-cover grayscale opacity-25"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.68)_50%,#0a0a0a_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5">
          <div data-mosaic-reveal className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              Next Step
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.25rem,5.2vw,4.75rem)]">
              THERE IS A PLACE FOR EVERY AMBITION.
            </h2>
            <p className="text-base sm:text-lg text-[#818181] leading-relaxed max-w-[54ch]">
              Find your space, meet your people and become part of something
              bigger.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/discover"
                className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
              >
                <span>Explore InteractUp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/join"
                className="inline-flex items-center gap-2.5 border border-[#525252] text-white px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
              >
                <span>Join the Community</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
