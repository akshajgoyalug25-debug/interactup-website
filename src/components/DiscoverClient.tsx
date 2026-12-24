"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Compass, Search } from "lucide-react";
import {
  LIVE_PROJECT_TRACKS,
  OPPORTUNITIES,
  type Opportunity,
} from "@/data/interactup";
import { ModalDialog } from "@/components/ModalDialog";
import { FindYourCircleWidget } from "@/components/FindYourCircleModal";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const TRACKS: ("All" | Opportunity["track"])[] = [
  "All",
  "Live Projects",
  "Speaking & Stage",
  "Startups & Execution",
  "Careers & Skills",
  "Global & Campus",
];

const FORMATS: ("All" | Opportunity["format"])[] = [
  "All",
  "Online",
  "Pan-India On-Ground",
  "Hybrid",
  "New Delhi Immersion",
];

// 7 Verified Opportunity Discovery Pathways with varied widths & treatments
const DISCOVERY_PATHWAYS = [
  {
    num: "01",
    title: "Live Projects",
    kicker: "Pan-India Field Execution",
    description:
      "Execute real Mystery Audits, Fixed Asset Audits, Stock Audits, and primary market research across Indian cities with vetted student teams.",
    href: "/projects",
    cta: "Explore Live Projects",
    widthClass: "lg:w-[540px]",
    image: "/images/interactup-projects.jpg",
    imageAspect: "aspect-[16/10]",
    imageAlt: "Illustrative visual representing live project execution",
  },
  {
    num: "02",
    title: "Leadership & Campus Roles",
    kicker: "45+ Campus Chapters",
    description:
      "Lead official InteractUp College Chapters, coordinate competitions, and collaborate directly with National Committees.",
    href: "/campus",
    cta: "Explore Campus Chapters",
    widthClass: "lg:w-[370px]",
  },
  {
    num: "03",
    title: "Speaking & Communication",
    kicker: "100% Free Cohorts",
    description:
      "Overcome stage fear in weekly Fluency Batches, Turncoat debates, JAM rounds, Mock Press simulations, and the 30s Speaker Booth.",
    href: "/speaker-booth",
    cta: "Try 30s Speaker Booth",
    widthClass: "lg:w-[490px]",
    image: "/images/interactup-stage.jpg",
    imageAspect: "aspect-[4/3]",
    imageAlt: "Illustrative visual representing public speaking cohorts",
  },
  {
    num: "04",
    title: "Competitions & Challenges",
    kicker: "National Arenas",
    description:
      "Test clarity and strategy in AdMack, Business Pitch arenas, Weekend Active Showcases, and managed corporate case leagues.",
    href: "/events",
    cta: "View Events & Arenas",
    widthClass: "lg:w-[380px]",
  },
  {
    num: "05",
    title: "Professional Networking",
    kicker: "InteractUp Professionals",
    description:
      "Join online and offline city meetups across Engineering, Medical, Law, Management, Finance, and Tech—plus peer Connect Circles.",
    href: "/ecosystem/interactup-professionals",
    cta: "Explore Professionals",
    widthClass: "lg:w-[450px]",
  },
  {
    num: "06",
    title: "Entrepreneurship & Startups",
    kicker: "Blueprint Syndicate & Start-Up Group",
    description:
      "Stress-test business models, build prototypes alongside co-builders, and pitch at InteractUp Startup Summits.",
    href: "/ecosystem/startup-group",
    cta: "Explore Start-Up Group",
    widthClass: "lg:w-[400px]",
  },
  {
    num: "07",
    title: "International Exposure",
    kicker: "InteractUp International",
    description:
      "Represent your campus in monthly cross-border online youth conferences and multi-timezone global dialogue cohorts.",
    href: "/ecosystem/interactup-international",
    cta: "Explore Global Meets",
    widthClass: "lg:w-[500px]",
    image: "/images/interactup-community-wide.jpg",
    imageAspect: "aspect-[16/10]",
    imageAlt: "Illustrative visual representing cross-campus and global dialogue",
  },
] as const;

export function DiscoverClient() {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track") ?? "All";
  const validInitial = TRACKS.includes(initialTrack as Opportunity["track"])
    ? (initialTrack as Opportunity["track"])
    : "All";

  const rootRef = useRef<HTMLDivElement>(null);
  const discoveryWrapRef = useRef<HTMLDivElement>(null);
  const discoveryTrackRef = useRef<HTMLDivElement>(null);

  const [track, setTrack] = useState<"All" | Opportunity["track"]>(validInitial);
  const [format, setFormat] = useState<"All" | Opportunity["format"]>("All");
  const [query, setQuery] = useState("");
  const [circleOpen, setCircleOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPPORTUNITIES.filter((opp) => {
      const matchesTrack = track === "All" || opp.track === track;
      const matchesFormat = format === "All" || opp.format === format;
      const matchesQuery =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.summary.toLowerCase().includes(q) ||
        opp.location.toLowerCase().includes(q) ||
        opp.track.toLowerCase().includes(q);
      return matchesTrack && matchesFormat && matchesQuery;
    });
  }, [track, format, query]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // 01. Hero: Masked Split-Line Typography + Subtle Backdrop Scale
      gsap.from("[data-opp-hero-line]", {
        yPercent: 105,
        duration: 0.95,
        ease: "power4.out",
        stagger: 0.1,
        clearProps: "transform",
      });

      gsap.from("[data-opp-hero-meta]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        delay: 0.25,
        stagger: 0.08,
        clearProps: "transform,opacity",
      });

      const heroBg = root.querySelector<HTMLElement>(".opp-hero-bg");
      if (heroBg) {
        gsap.fromTo(
          heroBg,
          { scale: 1.08 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-opp-hero-section]",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 02. Horizontal Editorial Discovery Track (Desktop >= 1024px, restrained pin distance)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const wrap = discoveryWrapRef.current;
        const trackEl = discoveryTrackRef.current;
        if (wrap && trackEl) {
          const getDistance = () =>
            Math.max(0, trackEl.scrollWidth - wrap.clientWidth + 64);

          gsap.to(trackEl, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              pin: true,
              scrub: 0.65,
              start: "top top",
              end: () => `+=${Math.min(Math.max(getDistance(), 900), 2400)}`,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // Mobile (< 1024px): Scroll-linked clip-path reveals for pathway panels
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-opp-pathway-img]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(28% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 46%",
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      // 03. Featured Experiences: Dual-Speed Layered Foreground/Background Parallax + Clip-Path Wipes
      const expFg = root.querySelector<HTMLElement>(".opp-exp-fg");
      const expBg = root.querySelector<HTMLElement>(".opp-exp-bg");
      if (expFg && expBg) {
        gsap.fromTo(
          expBg,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 6,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".opp-exp-stage",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          expFg,
          { clipPath: "inset(32% 0% 0% 0%)", yPercent: 8 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            yPercent: -6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".opp-exp-stage",
              start: "top 88%",
              end: "bottom 35%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Typographic Experience Titles shifting subtly on scroll
      gsap.utils.toArray<HTMLElement>("[data-opp-shift]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -24 : 24, opacity: 0.2 },
          {
            x: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.4,
            },
          }
        );
      });

      // 05. Closing section atmospheric image scale
      const closingImg = root.querySelector<HTMLElement>(".opp-closing-img");
      if (closingImg) {
        gsap.fromTo(
          closingImg,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".opp-closing-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, root);

    return () => {
      cleanupSync();
      ctx.revert();
    };
  }, []);

  const scrollToDirectory = () => {
    const el = document.getElementById("opportunity-directory");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          01 — EDITORIAL HERO: OPPORTUNITIES WITHOUT LIMITS.
          ===================================================================== */}
      <section
        data-opp-hero-section
        className="relative min-h-[88vh] flex flex-col justify-between border-b border-[#323232] pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      >
        {/* Inspected Hero Backdrop: interactup-speaker-closeup.jpg (dark upper-left for razor-sharp white text contrast) */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/interactup-speaker-closeup.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="opp-hero-bg object-cover object-right-top grayscale contrast-[1.14] brightness-[0.55] will-change-transform"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.78)_48%,rgba(10,10,10,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,transparent_28%,transparent_72%,#0a0a0a_100%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 flex-1 flex flex-col justify-between gap-14">
          <div
            data-opp-hero-meta
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#323232] pb-4 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="text-[#a58a68]">
              01 / Your Next Opportunity Starts Here
            </span>
            <span className="text-white/60">
              Pan-India Execution &middot; Global Cohorts
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1 className="lg:col-span-8 font-display font-medium tracking-[-0.035em] leading-[0.98] text-white text-[clamp(2.65rem,6.8vw,6.75rem)]">
              <span className="block overflow-hidden pb-1">
                <span data-opp-hero-line className="block">
                  OPPORTUNITIES
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-opp-hero-line className="block text-[#e8e2d8]">
                  WITHOUT LIMITS.
                </span>
              </span>
            </h1>

            <div className="lg:col-span-4 space-y-6 lg:pb-2">
              <p
                data-opp-hero-meta
                className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[40ch]"
              >
                Discover experiences that challenge you, connect you with
                people, and turn your ambitions into action.
              </p>

              <div data-opp-hero-meta className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToDirectory}
                  className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                >
                  <span>Browse Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setCircleOpen(true)}
                  className="inline-flex items-center gap-2 border border-[#525252] bg-[#0a0a0a]/60 text-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[#a58a68]" aria-hidden="true" />
                  <span>Find Your Circle</span>
                </button>
              </div>
            </div>
          </div>

          <div
            data-opp-hero-meta
            className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 pt-4"
          >
            <span>7 Verified Involvement Pathways</span>
            <span>Illustrative editorial visual</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 — OPPORTUNITY DISCOVERY (FLUID HORIZONTAL SHOWCASE ON DESKTOP)
          ===================================================================== */}
      <section
        ref={discoveryWrapRef}
        className="border-b border-[#323232] bg-[#0d0d0c] lg:min-h-screen flex flex-col justify-center py-20 lg:py-16 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 space-y-10 lg:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                02 / Opportunity Discovery
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.05] text-white text-[clamp(2rem,4.2vw,3.5rem)]">
                Seven ways to step in, contribute, and grow.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
              Every pathway reflects verified InteractUp programmes&mdash;no
              fabricated vacancies, deadlines, or guaranteed placements.
            </p>
          </div>

          {/* Horizontal Editorial Track on Desktop, Vertical Asymmetrical Stack on Mobile */}
          <div
            ref={discoveryTrackRef}
            className="flex flex-col lg:flex-row lg:flex-nowrap gap-6 lg:gap-8 lg:w-max items-stretch"
          >
            {DISCOVERY_PATHWAYS.map((item) => (
              <article
                key={item.num}
                className={`w-full ${item.widthClass} shrink-0 border border-[#323232] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#a58a68]">{item.num}</span>
                    <span className="text-[#818181]">{item.kicker}</span>
                  </div>

                  {"image" in item && item.image && (
                    <div
                      data-opp-pathway-img
                      className={`relative ${item.imageAspect} w-full overflow-hidden border border-[#323232] bg-[#141413]`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="object-cover grayscale contrast-[1.08]"
                      />
                    </div>
                  )}

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#818181] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#323232]">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
            <span className="w-8 h-px bg-[#a58a68]" aria-hidden="true" />
            <span>Scroll to move across the seven pathways</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 — FEATURED EXPERIENCES (LAYERED PARALLAX + TYPOGRAPHIC SHOWCASE)
          ===================================================================== */}
      <section className="border-b border-[#323232] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 space-y-20 sm:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                03 / Featured Experiences
              </div>
              <h2
                data-opp-shift
                className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.25rem,4.8vw,4.5rem)]"
              >
                Field execution, national research, and corporate arenas.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
              Six verified live project tracks bridging classroom theory and
              on-ground accountability across 45+ cities.
            </p>
          </div>

          {/* Part A: Layered Dual-Speed Photographic Stage for the 3 Pan-India Audit Tracks */}
          <div className="opp-exp-stage grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative pb-10 sm:pb-14">
              <div className="opp-exp-bg relative aspect-[16/11] w-[86%] overflow-hidden border border-[#323232] bg-[#141413]">
                <Image
                  src="/images/interactup-projects.jpg"
                  alt="Illustrative visual representing Pan-India field audits and review"
                  fill
                  sizes="(max-width: 1024px) 86vw, 44vw"
                  className="object-cover grayscale contrast-[1.08]"
                />
              </div>
              <div className="opp-exp-fg absolute right-0 bottom-0 w-[52%] aspect-[4/3] overflow-hidden border border-[#525252] bg-[#0a0a0a]">
                <Image
                  src="/images/interactup-community-wide.jpg"
                  alt="Illustrative visual representing multidisciplinary student teams"
                  fill
                  sizes="(max-width: 1024px) 52vw, 26vw"
                  className="object-cover grayscale contrast-[1.1]"
                />
                <div className="absolute bottom-2 left-2 bg-[#0a0a0a]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/75">
                  Illustrative visuals
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#323232] border-y border-[#323232]">
              {LIVE_PROJECT_TRACKS.slice(0, 3).map((item, idx) => (
                <div key={item.key} className="py-7 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#a58a68]">
                      0{idx + 1} &mdash; {item.cohort}
                    </span>
                    <span className="text-[#818181]">{item.status}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#818181] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Pure Typographic Composition for Research, Activation & Corporate Tracks */}
          <div className="divide-y divide-[#323232] border-y border-[#323232]">
            {LIVE_PROJECT_TRACKS.slice(3).map((item, idx) => (
              <div
                key={item.key}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-2 font-display text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-[#a58a68] leading-none">
                  0{idx + 4}
                </div>
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
                    {item.status}
                  </div>
                  <h3
                    data-opp-shift
                    className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white"
                  >
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.deliverables.map((del) => (
                      <span
                        key={del}
                        className="border border-[#323232] px-3 py-1 font-mono text-[10px] text-[#818181]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 — INTERACTIVE OPPORTUNITY DIRECTORY (CALM UTILITY SECTION)
          ===================================================================== */}
      <section
        id="opportunity-directory"
        className="border-b border-[#323232] py-20 sm:py-28 bg-[#0c0c0b]"
      >
        <div className="mx-auto max-w-[1440px] px-5 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                04 / Opportunity Directory
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.08] text-white text-[clamp(2rem,3.8vw,3.25rem)]">
                Search and filter verified cohorts.
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => setCircleOpen(true)}
                className="inline-flex items-center gap-2 border border-[#525252] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:border-[#a58a68] transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-[#a58a68]" aria-hidden="true" />
                <span>Not sure? Find Your Circle</span>
              </button>
            </div>
          </div>

          {/* Search, Format & Track Controls */}
          <div className="border border-[#323232] bg-[#0a0a0a] p-5 sm:p-7 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="relative flex-1">
                <label htmlFor="discover-search" className="sr-only">
                  Search opportunities
                </label>
                <Search
                  className="w-4 h-4 text-[#818181] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="discover-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search live audits, fluency batches, New Delhi immersion, startups..."
                  className="w-full pl-7 pr-2 py-2.5 bg-transparent border-b border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="format-select"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]"
                >
                  Format:
                </label>
                <select
                  id="format-select"
                  value={format}
                  onChange={(e) =>
                    setFormat(e.target.value as "All" | Opportunity["format"])
                  }
                  className="px-3.5 py-2.5 bg-[#141413] border border-[#323232] font-mono text-[11px] uppercase tracking-[0.12em] text-white outline-none focus:border-white"
                >
                  {FORMATS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2 pt-4 border-t border-[#323232]"
              role="group"
              aria-label="Filter by track"
            >
              {TRACKS.map((t) => {
                const active = track === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTrack(t)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors ${
                      active
                        ? "bg-white text-[#0a0a0a] border-white font-medium"
                        : "bg-transparent text-[#818181] border-[#323232] hover:border-[#525252] hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#818181]">
            <span>
              Showing {filtered.length} of {OPPORTUNITIES.length} Opportunities
            </span>
            {(track !== "All" || format !== "All" || query) && (
              <button
                type="button"
                onClick={() => {
                  setTrack("All");
                  setFormat("All");
                  setQuery("");
                }}
                className="text-white border-b border-white pb-0.5 hover:text-[#a58a68] hover:border-[#a58a68] transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Directory Rows */}
          {filtered.length === 0 ? (
            <div className="border border-[#323232] bg-[#0a0a0a] p-12 text-center space-y-4">
              <p className="font-display text-xl text-white">
                No opportunities match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTrack("All");
                  setFormat("All");
                  setQuery("");
                }}
                className="bg-white text-[#0a0a0a] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium"
              >
                Reset directory
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#323232] border-y border-[#323232]">
              {filtered.map((opp, idx) => (
                <Link
                  key={opp.slug}
                  href={`/discover/${opp.slug}`}
                  className="group py-7 sm:py-8 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#141413] transition-colors"
                >
                  <div className="lg:col-span-1 font-mono text-[11px] text-[#818181]">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="lg:col-span-4 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                      {opp.track} &middot; {opp.format}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-white group-hover:text-[#e8e2d8] transition-colors">
                      {opp.title}
                    </h3>
                  </div>

                  <p className="lg:col-span-5 text-sm text-[#818181] leading-relaxed">
                    {opp.summary}
                  </p>

                  <div className="lg:col-span-2 flex flex-col lg:items-end gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                      {opp.commitment}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white group-hover:text-[#a58a68] transition-colors">
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          05 — CLOSING INVITATION: THE NEXT CHAPTER IS YOURS.
          ===================================================================== */}
      <section className="opp-closing-section relative py-28 sm:py-36 overflow-hidden">
        <Image
          src="/images/interactup-community-wide.jpg"
          alt=""
          fill
          sizes="100vw"
          className="opp-closing-img object-cover grayscale opacity-25"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.68)_50%,#0a0a0a_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5">
          <div className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              05 / Next Step
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.25rem,5.2vw,4.75rem)]">
              THE NEXT CHAPTER IS YOURS.
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-[54ch]">
              Find your place. Build something meaningful. Grow with InteractUp.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/join"
                className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
              >
                <span>Join InteractUp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ecosystem"
                className="inline-flex items-center gap-2.5 border border-[#525252] text-white px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
              >
                <span>Explore 13 Ecosystems</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ModalDialog
        open={circleOpen}
        onClose={() => setCircleOpen(false)}
        title="Find Your Circle"
        subtitle="Get a tailored recommendation across InteractUp's 13 ecosystems."
      >
        <FindYourCircleWidget onNavigate={() => setCircleOpen(false)} />
      </ModalDialog>
    </div>
  );
}
