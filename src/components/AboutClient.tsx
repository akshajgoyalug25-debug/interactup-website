"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AUDIENCE_PILLARS } from "@/data/interactup";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const DOCUMENTARY_NUMBERS = [
  {
    value: "6,000+",
    label: "Community Members",
    detail:
      "Active students, working professionals, and builders across India and online global cohorts.",
  },
  {
    value: "45+",
    label: "Campus Chapters & Cities",
    detail:
      "University and city networks spanning metro hubs as well as Tier-2 and Tier-3 campuses.",
  },
  {
    value: "13",
    label: "Specialized Ecosystems",
    detail:
      "Interconnected initiatives covering speaking, hard skills, live projects, startups, and wellbeing.",
  },
] as const;

const BELIEFS = [
  {
    num: "01",
    title: "Access should never depend on fees or pedigree",
    detail:
      "Core speaking batches, Connect Circles, and peer learning remain 100% free so hesitation or geography never locks someone out.",
  },
  {
    num: "02",
    title: "Communication and execution belong in the same room",
    detail:
      "Speaking confidence without real work stays abstract; technical execution without communication stays unseen. InteractUp bridges both.",
  },
  {
    num: "03",
    title: "Zero-ego peers across disciplines",
    detail:
      "Engineering, Medical, Law, Management, Commerce, and Arts students learn alongside working professionals and founders without academic silos.",
  },
] as const;

export function AboutClient() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // 01. Cinematic documentary opening: masked lines + slow atmospheric backdrop scale
      gsap.from("[data-about-hero-line]", {
        yPercent: 105,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.12,
        clearProps: "transform",
      });

      gsap.from("[data-about-hero-meta]", {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        delay: 0.3,
        stagger: 0.08,
        clearProps: "transform,opacity",
      });

      const heroBg = root.querySelector<HTMLElement>(".about-hero-bg");
      if (heroBg) {
        gsap.fromTo(
          heroBg,
          { scale: 1.1 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-about-hero-section]",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 02. Horizontal clip-path wipes on documentary photographic plates
      gsap.utils.toArray<HTMLElement>("[data-about-plate]").forEach((plate) => {
        const img = plate.querySelector("img");
        gsap.fromTo(
          plate,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: plate,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: plate,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // 03. Scrubbed documentary numerals
      gsap.utils.toArray<HTMLElement>("[data-about-stat]").forEach((stat) => {
        gsap.fromTo(
          stat,
          { y: 30, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 04. Progressive chapter reveals
      gsap.utils.toArray<HTMLElement>("[data-about-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, root);

    return () => {
      cleanupSync();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          01 — CINEMATIC INTRODUCTION: MORE THAN A COMMUNITY. A MOVEMENT.
          ===================================================================== */}
      <section
        data-about-hero-section
        className="relative min-h-[88vh] flex flex-col justify-between border-b border-[#323232] pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/interactup-stage.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="about-hero-bg object-cover grayscale contrast-[1.12] brightness-[0.45] will-change-transform"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.72)_55%,rgba(10,10,10,0.45)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,transparent_25%,transparent_72%,#0a0a0a_100%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 flex-1 flex flex-col justify-between gap-14">
          <div
            data-about-hero-meta
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#323232] pb-4 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="text-[#a58a68]">01 / About InteractUp</span>
            <span className="text-white/60">
              100% Free &middot; Pan-India &amp; Global
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1 className="lg:col-span-8 font-display font-medium tracking-[-0.035em] leading-[0.98] text-white text-[clamp(2.5rem,6.4vw,6.25rem)]">
              <span className="block overflow-hidden pb-1">
                <span data-about-hero-line className="block">
                  MORE THAN A COMMUNITY.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-about-hero-line className="block text-[#e8e2d8]">
                  A MOVEMENT.
                </span>
              </span>
            </h1>

            <div className="lg:col-span-4 space-y-5 lg:pb-2">
              <p
                data-about-hero-meta
                className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[40ch]"
              >
                An ecosystem built to bring young minds together, unlock
                potential and turn ambition into meaningful action.
              </p>
              <div
                data-about-hero-meta
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50"
              >
                Illustrative documentary visual
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 — OUR PURPOSE: DOCUMENTARY STORYTELLING
          ===================================================================== */}
      <section className="border-b border-[#323232] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-about-reveal className="lg:col-span-6 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                02 / Our Purpose
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2rem,4.2vw,3.75rem)]">
                Why we unified communication, skill, and execution under one
                pro-bono roof.
              </h2>
            </div>

            <div
              data-about-reveal
              className="lg:col-span-6 space-y-6 text-base sm:text-lg text-[#818181] leading-relaxed"
            >
              <p className="text-white/90">
                Most platforms separate communication from execution&mdash;forcing
                students and early-career builders to choose between isolated
                speaking clubs, expensive courses, or transactional networking.
              </p>
              <p>
                InteractUp bridges academic theory and real-world execution:
                small-group Fluency Batches to conquer stage fear, Mind
                Nutrients for hard skills like financial valuations and AI
                workflows, Pan-India Live Projects for real corporate work,
                Connect Circles for genuine friendships, and InteractUp
                International for cross-border dialogue.
              </p>
            </div>
          </div>

          <figure className="space-y-3">
            <div
              data-about-plate
              className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden border border-[#323232] bg-[#141413]"
            >
              <Image
                src="/images/interactup-community-wide.jpg"
                alt="Illustrative editorial visual representing cross-campus youth collaboration"
                fill
                sizes="100vw"
                className="object-cover grayscale contrast-[1.08]"
              />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
              <span>Cross-disciplinary peer rooms &amp; live execution</span>
              <span>Illustrative editorial visual</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =====================================================================
          03 — THE MOVEMENT IN NUMBERS (VERIFIED STATS ONLY)
          ===================================================================== */}
      <section className="border-b border-[#323232] py-24 sm:py-32 bg-[#0d0d0c]">
        <div className="mx-auto max-w-[1440px] px-5 space-y-12">
          <div
            data-about-reveal
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]"
          >
            03 / The Movement in Numbers
          </div>

          <div className="divide-y divide-[#323232] border-y border-[#323232]">
            {DOCUMENTARY_NUMBERS.map((item) => (
              <div
                key={item.label}
                data-about-stat
                className="py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
              >
                <div className="md:col-span-5 font-display font-medium tracking-[-0.045em] leading-none text-white text-[clamp(3.75rem,9vw,7.5rem)]">
                  {item.value}
                </div>
                <div className="md:col-span-7 space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                    {item.label}
                  </h3>
                  <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[54ch]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 — A COMMUNITY OF POSSIBILITIES (ASYMMETRIC AUDIENCE BANDS)
          ===================================================================== */}
      <section className="border-b border-[#323232] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div data-about-reveal className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                04 / A Community of Possibilities
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4vw,3.5rem)]">
                Three interconnected groups moving forward together.
              </h2>
            </div>
            <p
              data-about-reveal
              className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed"
            >
              Students, working professionals, and startup builders share the
              same network&mdash;turning conversations into mentorship, projects,
              and collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <figure className="lg:col-span-5 space-y-3">
              <div
                data-about-plate
                className="relative aspect-[4/4.5] w-full overflow-hidden border border-[#323232] bg-[#141413]"
              >
                <Image
                  src="/images/interactup-projects.jpg"
                  alt="Illustrative editorial visual representing students, professionals, and builders collaborating"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover grayscale contrast-[1.08]"
                />
              </div>
              <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                <span>Peer execution &amp; builder cohorts</span>
                <span>Illustrative visual</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-7 divide-y divide-[#323232] border-y border-[#323232]">
              {AUDIENCE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  data-about-reveal
                  className="py-8 sm:py-10 space-y-3"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#a58a68]">
                      0{idx + 1} / {pillar.tag}
                    </span>
                    <Link
                      href={pillar.ctaHref}
                      className="inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#818181] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 — WHAT WE BELIEVE (WITH SECONDARY GOVERNANCE LINK TO /people)
          ===================================================================== */}
      <section className="border-b border-[#323232] py-24 sm:py-32 bg-[#0d0d0c]">
        <div className="mx-auto max-w-[1440px] px-5 space-y-14">
          <div data-about-reveal className="max-w-3xl space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              05 / What We Believe
            </div>
            <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4vw,3.5rem)]">
              Principles shaped by real rooms and student stewardship.
            </h2>
          </div>

          <div className="divide-y divide-[#323232] border-y border-[#323232]">
            {BELIEFS.map((b) => (
              <div
                key={b.num}
                data-about-reveal
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
              >
                <span className="lg:col-span-2 font-mono text-xs text-[#a58a68]">
                  {b.num}
                </span>
                <h3 className="lg:col-span-5 font-display text-2xl font-medium text-white">
                  {b.title}
                </h3>
                <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Secondary note linking to People & Committees */}
          <div
            data-about-reveal
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 text-sm text-[#818181]"
          >
            <p>
              Steered by student-led National Committees and certified mentors
              across India.
            </p>
            <Link
              href="/people"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors shrink-0"
            >
              <span>Meet People &amp; Committees</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 — CLOSING STATEMENT: THE FUTURE IS BUILT TOGETHER.
          ===================================================================== */}
      <section className="py-28 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5">
          <div data-about-reveal className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              06 / Next Step
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.25rem,5.2vw,4.75rem)]">
              THE FUTURE IS BUILT TOGETHER.
            </h2>
            <p className="text-base sm:text-lg text-[#818181] leading-relaxed max-w-[54ch]">
              Be part of a community that believes in what young people can
              create together.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/ecosystem"
                className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
              >
                <span>Explore the InteractUp Ecosystem</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/join"
                className="inline-flex items-center gap-2.5 border border-[#525252] text-white px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
              >
                <span>Join Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
