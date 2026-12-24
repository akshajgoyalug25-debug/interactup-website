"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Globe, MapPin, RotateCcw } from "lucide-react";
import { ATLAS_HUBS, type AtlasHub } from "@/data/interactup";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const AtlasGlobe3D = dynamic(
  () => import("@/components/AtlasGlobe3D").then((m) => m.AtlasGlobe3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] sm:h-[540px] lg:h-[680px] w-full bg-[#0d0d0c] border border-[#323232] flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#818181]">
        Loading Dotted Globe...
      </div>
    ),
  }
);

const HUB_IMAGES = [
  "/images/interactup-community-wide.jpg",
  "/images/interactup-projects.jpg",
  "/images/interactup-stage.jpg",
  "/images/interactup-speaker-closeup.jpg",
];

const HUB_TYPES: ("All" | AtlasHub["type"])[] = [
  "All",
  "Immersion Hub",
  "Metro Chapter Cluster",
  "Tier-2/3 Network",
  "Global Online Cohort",
];

export function AtlasClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const hubShowcaseRef = useRef<HTMLElement>(null);
  const hubTitleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeHubIdxRef = useRef(0);

  const [filterType, setFilterType] = useState<"All" | AtlasHub["type"]>("All");
  const [selectedId, setSelectedId] = useState(ATLAS_HUBS[0].id);
  const [resetSignal, setResetSignal] = useState(0);

  const visibleHubs = useMemo(() => {
    return filterType === "All"
      ? ATLAS_HUBS
      : ATLAS_HUBS.filter((h) => h.type === filterType);
  }, [filterType]);

  const activeHub =
    visibleHubs.find((h) => h.id === selectedId) ?? visibleHubs[0];

  const activeHubIdx = Math.max(
    0,
    ATLAS_HUBS.findIndex((h) => h.id === activeHub.id)
  );
  const activeHubImage = HUB_IMAGES[activeHubIdx % HUB_IMAGES.length];

  const domesticHubs = useMemo(
    () => ATLAS_HUBS.filter((h) => h.type !== "Global Online Cohort"),
    []
  );

  const globalCohort = useMemo(
    () => ATLAS_HUBS.find((h) => h.type === "Global Online Cohort"),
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
      // 1. Opening Hero & Globe Entrance
      gsap.from("[data-atlas-hero]", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
      });

      gsap.from("[data-atlas-globe]", {
        scale: 0.96,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.15,
        clearProps: "transform,opacity",
      });

      // 2. Desktop 2:1:2 SIRNIK Hub Explorer Pinning & 50vh Activation
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const grid = hubShowcaseRef.current?.querySelector<HTMLElement>(".atlas-eco-grid");
        const leftPin = hubShowcaseRef.current?.querySelector<HTMLElement>(".atlas-eco-left");
        const rightList = hubShowcaseRef.current?.querySelector<HTMLElement>(".atlas-eco-right");

        if (grid && leftPin && rightList) {
          ScrollTrigger.create({
            trigger: grid,
            start: "top top",
            end: () => `+=${Math.max(0, rightList.offsetHeight - window.innerHeight)}`,
            pin: leftPin,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          let rafLock = false;
          const updateByScroll = () => {
            if (rafLock) return;
            rafLock = true;
            requestAnimationFrame(() => {
              const targetY = window.innerHeight * 0.5;
              let nextIdx = 0;
              for (let i = 0; i < hubTitleRefs.current.length; i++) {
                const el = hubTitleRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const center = rect.top + rect.height / 2;
                if (center <= targetY) nextIdx = i;
                else break;
              }
              if (nextIdx !== activeHubIdxRef.current) {
                activeHubIdxRef.current = nextIdx;
                setSelectedId(ATLAS_HUBS[nextIdx].id);
              }
              rafLock = false;
            });
          };

          ScrollTrigger.create({
            trigger: grid,
            start: "top bottom",
            end: "bottom top",
            onUpdate: updateByScroll,
            onRefresh: updateByScroll,
            invalidateOnRefresh: true,
          });
        }
      });

      // 3. Atmospheric Full-Bleed Background Parallax (SIRNIK section_about-next)
      const atmoBg = root.querySelector<HTMLElement>(".atlas-atmo-bg");
      if (atmoBg) {
        gsap.fromTo(
          atmoBg,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".atlas-atmo-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".atlas-atmo-beat").forEach((beat) => {
        gsap.from(beat, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: beat,
            start: "top 90%",
            once: true,
          },
        });
      });

      // 4. Beyond Campus: Scroll-Linked Clip-Path Image Reveals + Continuous Scale
      gsap.utils.toArray<HTMLElement>("[data-atlas-image]").forEach((wrap) => {
        const inner = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: "inset(36% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: wrap,
              start: "top 92%",
              end: "top 40%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );

        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1.0,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // 5. Verified Footprint Stats: Scroll-Linked Scrubbed Entrance
      gsap.utils.toArray<HTMLElement>("[data-atlas-stat]").forEach((stat) => {
        gsap.fromTo(
          stat,
          { y: 28, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 6. Closing Section Atmospheric Image Scale
      const closingImg = root.querySelector<HTMLElement>(".atlas-closing-img");
      if (closingImg) {
        gsap.fromTo(
          closingImg,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".atlas-closing-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 7. Editorial Text Reveals
      gsap.utils.toArray<HTMLElement>("[data-atlas-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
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

      // Mobile hub rows
      const mobRows = gsap.utils.toArray<HTMLElement>("[data-atlas-row]");
      if (mobRows.length > 0) {
        gsap.from(mobRows, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          stagger: 0.05,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-atlas-index]",
            start: "top 92%",
            once: true,
          },
        });
      }
    }, root);

    return () => {
      cleanupSync();
      ctx.revert();
    };
  }, []);

  const handleSelectHub = (id: string, scrollToGlobe = false) => {
    const foundIdx = ATLAS_HUBS.findIndex((h) => h.id === id);
    if (foundIdx >= 0) activeHubIdxRef.current = foundIdx;
    setSelectedId(id);
    if (scrollToGlobe) {
      const target = document.getElementById("atlas-globe-stage");
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          01 — OPENING SECTION: Atmospheric Header + Interactive Dotted Globe
          ===================================================================== */}
      <section className="relative border-b border-[#323232] pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        {/* Subtle atmospheric monochrome texture behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden opacity-[0.09]"
        >
          <Image
            src="/images/interactup-community-wide.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover grayscale contrast-[1.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 space-y-10 lg:space-y-12">
          {/* Editorial Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#525252] pb-8">
            <div className="lg:col-span-8 space-y-4">
              <div
                data-atlas-hero
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]"
              >
                01 / Our World &mdash; InteractUp Atlas
              </div>
              <h1
                data-atlas-hero
                className="font-display font-medium tracking-[-0.035em] leading-[1.01] text-white text-[clamp(2.5rem,5.4vw,5.25rem)]"
              >
                Connected across campuses,
                <br />
                cities, and cohorts.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4 lg:pb-1">
              <p
                data-atlas-hero
                className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[42ch]"
              >
                A living youth ecosystem uniting 6,000+ students, young
                professionals, and builders across 45+ campus chapters and
                cities in India, alongside online global cohorts.
              </p>
              <div
                data-atlas-hero
                className="flex flex-wrap items-center gap-6 pt-1 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                <span className="text-white">
                  6,000+ <span className="text-[#818181]">Members</span>
                </span>
                <span className="text-[#323232]" aria-hidden="true">
                  /
                </span>
                <span className="text-white">
                  45+ <span className="text-[#818181]">Campuses &amp; Cities</span>
                </span>
              </div>
            </div>
          </div>

          {/* Main Visual Stage: Dotted 3D Globe + Editorial Inspector Panel */}
          <div
            id="atlas-globe-stage"
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#323232] bg-[#0d0d0c]"
          >
            {/* Globe Canvas */}
            <div
              data-atlas-globe
              className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-[#323232]"
            >
              <AtlasGlobe3D
                hubs={domesticHubs}
                selectedId={activeHub.id}
                onSelect={(id) => handleSelectHub(id)}
                resetSignal={resetSignal}
              />

              {/* Subtle bottom control bar (normal flow so it never overlaps the sphere) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#323232] px-4 sm:px-6 py-3 bg-[#0a0a0a]">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                  Drag to rotate &middot; Tap or hover markers
                </div>
                <button
                  type="button"
                  onClick={() => setResetSignal((s) => s + 1)}
                  className="inline-flex items-center gap-2 border border-[#525252] bg-[#0a0a0a] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 hover:border-[#a58a68] hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset View</span>
                </button>
              </div>
            </div>

            {/* Active Location Information Panel */}
            <aside
              aria-live="polite"
              className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 lg:p-9 bg-[#0a0a0a]"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#323232] pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                    {activeHub.type}
                  </span>
                  <span className="font-mono text-[10px] text-[#818181]">
                    {activeHub.latLngLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
                    {activeHub.region}
                  </div>
                  <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] leading-[1.15] text-white">
                    {activeHub.name}
                  </h2>
                </div>

                <p className="text-sm text-[#818181] leading-relaxed">
                  {activeHub.description}
                </p>

                <div className="space-y-3 border-t border-[#323232] pt-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Active Programs
                  </div>
                  <ul className="space-y-2">
                    {activeHub.activePrograms.map((prog) => (
                      <li
                        key={prog}
                        className="flex items-baseline gap-2.5 text-sm text-white/90"
                      >
                        <span
                          className="font-mono text-[10px] text-[#a58a68]"
                          aria-hidden="true"
                        >
                          &mdash;
                        </span>
                        <span>{prog}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeHub.id === "tier-2-3" && (
                  <p className="text-xs text-[#818181] border-l border-[#a58a68] pl-3 leading-relaxed">
                    Marker represents a broad geographic indicator for 45+
                    connected campuses and cities across Tier-2 and Tier-3
                    India.
                  </p>
                )}

                {activeHub.type === "Global Online Cohort" && (
                  <p className="text-xs text-[#818181] border-l border-[#a58a68] pl-3 leading-relaxed">
                    Operates online across time zones rather than at a fixed
                    physical chapter address.
                  </p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#323232] space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/join"
                    className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                  >
                    <span>Join Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/campus"
                    className="inline-flex items-center gap-2 border border-[#525252] text-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                  >
                    <span>Campus Chapters</span>
                  </Link>
                </div>

                <p className="font-mono text-[10px] leading-relaxed text-[#818181]">
                  Note: Pins mark verified Indian hubs only. Connection arcs
                  illustrate cross-hub community flow, not formal partner
                  routes.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 — ATMOSPHERIC FULL-BLEED STORYTELLING BAND (SIRNIK about-next)
          ===================================================================== */}
      <section className="atlas-atmo-section relative min-h-[105vh] sm:min-h-[120vh] bg-[#0a0a0a] text-white overflow-hidden flex items-stretch">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/interactup-community-wide.jpg"
            alt="Illustrative atmospheric monochrome photograph of youth collaboration"
            fill
            sizes="100vw"
            className="atlas-atmo-bg object-cover grayscale contrast-[1.12] brightness-[0.6] will-change-transform"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.45)_50%,#0a0a0a_100%)]"
        />

        <div className="relative z-[2] mx-auto w-full max-w-[1440px] px-5 py-28 sm:py-36 flex flex-col justify-between gap-24 sm:gap-36">
          <div className="atlas-atmo-beat max-w-[380px] mx-auto sm:ml-[14%] space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              02 / Global Community
            </div>
            <p className="text-lg sm:text-xl leading-[1.35] text-white/90">
              Participation should never depend on living in a single metro.
              InteractUp unites city hubs, Tier-2/3 campuses, and online rooms.
            </p>
          </div>

          <div className="atlas-atmo-beat max-w-[400px] mx-auto sm:mr-[14%] space-y-3">
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
              National Reach.
            </h2>
            <p className="text-base sm:text-lg leading-[1.4] text-white/80">
              Students, working professionals, and builders collaborate across
              Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and 45+ campus
              chapters nationwide.
            </p>
          </div>

          <div className="atlas-atmo-beat max-w-[420px] mx-auto sm:ml-[24%] space-y-3">
            <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
              InteractUp International.
            </h3>
            <p className="text-base leading-[1.4] text-white/80">
              Monthly online conferences unite delegates across time zones
              digitally—so no fabricated foreign city pins are plotted on the
              globe.
            </p>
            <div className="pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              Illustrative editorial visual
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 — VERIFIED HUB EXPLORER (SIRNIK 2:1:2 PINNED SPLIT ON DESKTOP)
          ===================================================================== */}
      <section ref={hubShowcaseRef} className="bg-[#0a0a0a] text-white">
        {/* Desktop 2:1:2 Pinned Split */}
        <div className="atlas-eco-grid hidden lg:grid mx-auto max-w-[1440px] px-5 grid-cols-5 gap-5 items-start">
          {/* Left (Cols 1-2, Pinned 100vh) */}
          <div className="atlas-eco-left col-span-2 h-screen py-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="relative w-full h-[53vh] overflow-hidden bg-[#141414]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeHub.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeHubImage}
                      alt={`Illustrative visual for ${activeHub.name}`}
                      fill
                      sizes="40vw"
                      className="object-cover grayscale contrast-[1.06]"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-3 left-3 bg-[#0a0a0a]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                  Illustrative editorial visual
                </div>
              </div>

              <div className="space-y-3 text-[15px] leading-[1.2] font-medium">
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Region</span>
                  <span className="text-[#a58a68]">{activeHub.region}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Classification</span>
                  <span className="text-white/60">{activeHub.type}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Coordinates</span>
                  <span className="text-white/60">{activeHub.latLngLabel}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Programs</span>
                  <span className="text-white/60 line-clamp-1">
                    {activeHub.activePrograms.join(" · ")}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => handleSelectHub(activeHub.id, true)}
                className="group inline-block text-[15px] font-medium text-white pb-1"
              >
                <span className="block">Locate on Globe</span>
                <span className="block h-[1px] w-full bg-white mt-1 transition-transform origin-left duration-300 group-hover:scale-x-75" />
              </button>
              <Link
                href="/join"
                className="text-[15px] text-white/60 hover:text-white transition-colors pb-1"
              >
                Connect with hub &rarr;
              </Link>
            </div>
          </div>

          {/* Center (Col 3, Vertically Centered Index) */}
          <div className="col-span-1 sticky top-0 h-screen flex items-center justify-end pr-12 xl:pr-20">
            <motion.span
              key={activeHubIdx}
              initial={{ y: 6, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="inline-block text-[15px] font-medium text-white tabular-nums"
            >
              {String(activeHubIdx + 1).padStart(2, "0")} /{" "}
              {String(ATLAS_HUBS.length).padStart(2, "0")}
            </motion.span>
          </div>

          {/* Right (Cols 4-5, Borderless Giant Titles + 40vh Vignette Masks) */}
          <div className="atlas-eco-right col-span-2 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none sticky top-0 z-10 h-screen"
            >
              <div className="h-[40vh] bg-gradient-to-b from-[#0a0a0a] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            </div>

            <div className="-mt-[100vh] pt-[50vh] pb-[50vh] flex flex-col gap-6">
              {ATLAS_HUBS.map((hub, idx) => {
                const active = hub.id === activeHub.id;
                return (
                  <button
                    key={hub.id}
                    ref={(el) => {
                      hubTitleRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => handleSelectHub(hub.id)}
                    onClick={() => handleSelectHub(hub.id, true)}
                    className={`w-full text-left py-2 transition-colors duration-200 ${
                      active ? "text-white" : "text-white/35 hover:text-white/75"
                    }`}
                  >
                    <span className="font-display text-[clamp(2.35rem,3.8vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.02em] block">
                      {hub.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile View: Filter Strip + Tap Index */}
        <div className="lg:hidden mx-auto max-w-[1440px] px-5 py-20 space-y-8 border-y border-[#323232]">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              03 / Verified Hub Directory
            </div>
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-white">
              Pan-India &amp; Online Cohorts
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2 border-y border-[#323232] py-4"
            role="group"
            aria-label="Filter hubs by category"
          >
            {HUB_TYPES.map((t) => {
              const active = filterType === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilterType(t);
                    const first =
                      t === "All"
                        ? ATLAS_HUBS[0]
                        : ATLAS_HUBS.find((h) => h.type === t);
                    if (first) setSelectedId(first.id);
                  }}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors ${
                    active
                      ? "bg-white text-[#0a0a0a] border-white font-medium"
                      : "bg-transparent text-[#818181] border-[#323232]"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          <div
            data-atlas-index
            className="divide-y divide-[#323232] border-b border-[#323232]"
          >
            {visibleHubs.map((hub, idx) => {
              const isSelected = hub.id === activeHub.id;
              const isOnline = hub.type === "Global Online Cohort";
              return (
                <button
                  key={hub.id}
                  data-atlas-row
                  type="button"
                  onClick={() => handleSelectHub(hub.id, true)}
                  className={`w-full text-left py-6 px-2 space-y-2 transition-colors ${
                    isSelected ? "bg-[#141413]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                    <span className="flex items-center gap-1.5">
                      {isOnline ? (
                        <Globe className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <MapPin className="w-3 h-3" aria-hidden="true" />
                      )}
                      {hub.region}
                    </span>
                    <span className="text-[#818181]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display text-xl font-medium text-white">
                      {hub.name}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
                  </div>
                  <p className="text-sm text-[#818181] leading-relaxed">
                    {hub.description}
                  </p>
                </button>
              );
            })}
          </div>

          {globalCohort && filterType !== "Global Online Cohort" && (
            <p className="text-xs text-[#818181] leading-relaxed">
              <strong className="text-white font-medium">
                InteractUp International
              </strong>{" "}
              runs monthly online conferences across time zones rather than from
              fixed international offices.
            </p>
          )}
        </div>
      </section>

      {/* =====================================================================
          04 — BEYOND CAMPUS SECTION: Scroll-Linked Clip-Path Image Choreography
          ===================================================================== */}
      <section className="border-y border-[#323232] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 space-y-14 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div data-atlas-reveal className="lg:col-span-7 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                04 / Beyond Campus
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,4vw,3.5rem)] text-white">
                Connecting people across disciplines, institutions, and careers.
              </h2>
            </div>

            <p
              data-atlas-reveal
              className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed"
            >
              Most student networks stay trapped inside a single degree or city.
              InteractUp bridges Engineering, Medical, Law, Management,
              Commerce, and Arts—putting students in direct conversation with
              working professionals, founders, and campus leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <figure className="lg:col-span-7 space-y-3">
              <div
                data-atlas-image
                className="relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]"
              >
                <Image
                  src="/images/interactup-projects.jpg"
                  alt="Illustrative editorial visual representing multidisciplinary student project execution"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover grayscale contrast-[1.06]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                <span>Cross-campus peer learning &amp; live execution</span>
                <span>Illustrative editorial visual</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-8">
              <figure className="space-y-3">
                <div
                  data-atlas-image
                  className="relative aspect-[4/3] w-full overflow-hidden border border-[#323232] bg-[#141413]"
                >
                  <Image
                    src="/images/interactup-stage.jpg"
                    alt="Illustrative editorial visual representing public speaking and stage showcases"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover grayscale contrast-[1.06]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                  <span>Speaking cohorts &amp; showcases</span>
                  <span>Illustrative editorial visual</span>
                </figcaption>
              </figure>

              <div
                data-atlas-reveal
                className="space-y-4 border-t border-[#323232] pt-6"
              >
                <p className="text-sm text-[#818181] leading-relaxed">
                  From Mystery, Stock, and Fixed Asset Audits executed across
                  Indian cities to weekly free fluency batches and founder pitch
                  arenas, InteractUp turns geographic reach into real shared
                  work.
                </p>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors"
                >
                  <span>Explore Live Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 — VERIFIED FOOTPRINT SECTION (SCROLL-SCRUBBED IMPACT METRICS)
          ===================================================================== */}
      <section className="relative border-b border-[#323232] py-24 sm:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
        >
          <Image
            src="/images/interactup-projects.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover grayscale contrast-[1.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 space-y-12">
          <div
            data-atlas-reveal
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]"
          >
            05 / Verified Footprint
          </div>

          <div className="divide-y divide-[#323232] border-y border-[#323232]">
            <div
              data-atlas-stat
              className="py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-5 font-display font-medium tracking-[-0.04em] leading-none text-white text-[clamp(3.75rem,9vw,7.5rem)]">
                6,000+
              </div>
              <div className="md:col-span-7 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                  Community members across India
                </h3>
                <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[54ch]">
                  Students, working professionals, and builders participating
                  across InteractUp&apos;s 13 specialized ecosystems and online
                  global meets.
                </p>
              </div>
            </div>

            <div
              data-atlas-stat
              className="py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-5 font-display font-medium tracking-[-0.04em] leading-none text-white text-[clamp(3.75rem,9vw,7.5rem)]">
                45+
              </div>
              <div className="md:col-span-7 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                  Campus chapters and cities
                </h3>
                <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[54ch]">
                  University networks connecting metro hubs as well as Tier-2
                  and Tier-3 campuses to competitions, R&amp;D collaborations,
                  live projects, and internships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 — CLOSING SECTION (ATMOSPHERIC BACKDROP + CTAS)
          ===================================================================== */}
      <section className="atlas-closing-section relative py-28 sm:py-36 overflow-hidden">
        <Image
          src="/images/interactup-stage.jpg"
          alt=""
          fill
          sizes="100vw"
          className="atlas-closing-img object-cover grayscale opacity-25"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.68)_50%,#0a0a0a_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5">
          <div data-atlas-reveal className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              06 / Next Step
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2.25rem,5vw,4.5rem)]">
              Where you study or live should never limit who you learn with.
            </h2>
            <p className="text-base sm:text-lg text-[#818181] leading-relaxed max-w-[56ch]">
              Explore the 13 specialized ecosystems that power InteractUp, or
              step into the community to collaborate with peers across campuses
              and industries.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/ecosystem"
                className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
              >
                <span>Explore the Ecosystem</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/join"
                className="inline-flex items-center gap-2.5 border border-[#525252] text-white px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
              >
                <span>Join InteractUp</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
