"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  ECOSYSTEMS,
  LIVE_PROJECT_TRACKS,
  PEOPLE_AND_COMMITTEES,
  OFFICIAL_LINKS,
} from "@/data/interactup";
import { ModalDialog } from "@/components/ModalDialog";
import { FindYourCircleWidget } from "@/components/FindYourCircleModal";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const ECOSYSTEM_IMAGES = [
  "/images/interactup-stage.jpg",
  "/images/interactup-community-wide.jpg",
  "/images/interactup-speaker-closeup.jpg",
  "/images/interactup-projects.jpg",
];

const PEOPLE_IMAGES = [
  "/images/interactup-speaker-closeup.jpg",
  "/images/interactup-stage.jpg",
  "/images/interactup-community-wide.jpg",
  "/images/interactup-projects.jpg",
];

const PHILOSOPHY_WORDS =
  "InteractUp creates opportunities for people to learn, exchange ideas, develop leadership and turn ambition into action.".split(
    " "
  );

const PHILOSOPHY_PRINCIPLES = [
  {
    num: "01",
    title: "Connect",
    description:
      "Bring people, communities and opportunities together across campuses, cities, and disciplines.",
    bgClass: "bg-white text-[#0a0a0a]",
    borderClass: "border-[#9d9d9d]",
    mutedClass: "text-[#0a0a0a]/65",
    lineClass: "bg-[#0a0a0a]",
    ctaHref: "/atlas",
    ctaLabel: "Explore our world",
    image: "/images/interactup-community-wide.jpg",
    imageAlt:
      "Illustrative editorial photograph of students connecting in a campus courtyard",
  },
  {
    num: "02",
    title: "Develop",
    description:
      "Create spaces for learning, leadership and personal growth—from weekly fluency batches to hard-skill sprints.",
    bgClass: "bg-[#818181] text-[#0a0a0a]",
    borderClass: "border-[#525252]",
    mutedClass: "text-[#0a0a0a]/75",
    lineClass: "bg-[#0a0a0a]",
    ctaHref: "/speaker-booth",
    ctaLabel: "Try 30s Speaker Booth",
    image: "/images/interactup-speaker-closeup.jpg",
    imageAlt:
      "Illustrative editorial portrait of a young speaker practicing stage presence",
  },
  {
    num: "03",
    title: "Build",
    description:
      "Turn ideas into projects, collaboration and meaningful impact through Pan-India live audits and startup syndicates.",
    bgClass: "bg-[#3f3f3f] text-white",
    borderClass: "border-[#727272]",
    mutedClass: "text-white/75",
    lineClass: "bg-white",
    ctaHref: "/projects",
    ctaLabel: "Explore live projects",
    image: "/images/interactup-projects.jpg",
    imageAlt:
      "Illustrative editorial photograph of student builders executing a live project",
  },
];

const CAMPUS_PATHWAYS = [
  {
    num: "001",
    title: "Official College Chapters",
    detail:
      "Active across 45+ premier campuses pan-India, bringing competitions, R&D integration, internships, and international delegations to every academic stream.",
  },
  {
    num: "002",
    title: "Public Speaking & Fluency",
    detail:
      "100% free weekly small-group fluency batches, Turncoat debates, Extempore battles, JAM rounds, and Mock Press simulations.",
  },
  {
    num: "003",
    title: "University Immersion — New Delhi",
    detail:
      "Customizable multi-day experiential bootcamps combining live market challenges, AdMack, Business Pitch, and institutional visits.",
  },
  {
    num: "004",
    title: "Events & Global Dialogue",
    detail:
      "Monthly InteractUp International meets uniting student delegates across time zones alongside weekly Connect Circles.",
  },
];

const JOIN_TRACKS = [
  "Public Speaking & Fluency",
  "Pan-India Live Projects",
  "Campus Chapter Lead",
  "Startups & Builders",
];

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ecoSectionRef = useRef<HTMLElement>(null);
  const ecoTitleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeEcoRef = useRef(0);

  const [activeEcoIdx, setActiveEcoIdx] = useState(0);
  const [mobileOpenEco, setMobileOpenEco] = useState<number | null>(0);
  const [circleModalOpen, setCircleModalOpen] = useState(false);

  // SIRNIK 2-step Form Card state
  const [formStep, setFormStep] = useState<1 | 2>(1);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formOrg, setFormOrg] = useState("");
  const [formTrack, setFormTrack] = useState(JOIN_TRACKS[0]);
  const [formNote, setFormNote] = useState("");
  const [formError, setFormError] = useState("");
  const [formDone, setFormDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // 1. Hero Entrance Stagger & Image Clip Reveal
      gsap.from(".hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.fromTo(
        ".hero-img-reveal",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "clipPath",
        }
      );

      gsap.to(".hero-img-reveal img", {
        yPercent: 8,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-img-reveal",
          start: "top 30%",
          end: "bottom top",
          scrub: true,
        },
      });

      // Section 03: Atmospheric Full-Bleed Portrait Parallax & Beats
      const atmoImg = rootRef.current?.querySelector(".atmo-bg-img");
      if (atmoImg) {
        gsap.fromTo(
          atmoImg,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".section-about-next",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".atmo-beat").forEach((beat) => {
        gsap.from(beat, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: beat,
            start: "top 88%",
            once: true,
          },
        });
      });

      // 2. Desktop Pinned & Scrubbed Choreography (matching SIRNIK >= 1024px)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        // Section 02: Scrubbed Word Fly-In inside 240vh pin container
        const pinHeight = rootRef.current?.querySelector(".philosophy-pin");
        const words = rootRef.current?.querySelectorAll(".philosophy-word");
        if (pinHeight && words && words.length > 0) {
          gsap.fromTo(
            words,
            { x: 240, opacity: 0.1 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.025,
              ease: "power3.out",
              scrollTrigger: {
                trigger: pinHeight,
                start: "top 80%",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }

        // Section 04: SIRNIK Works Pinning + Scroll-Driven Activation Line (ACTIVATE_Y = 0.50)
        const ecoGrid = ecoSectionRef.current?.querySelector<HTMLElement>(".eco-desktop-grid");
        const ecoLeft = ecoSectionRef.current?.querySelector<HTMLElement>(".eco-left-pin");
        const ecoRight = ecoSectionRef.current?.querySelector<HTMLElement>(".eco-right-list");
        if (ecoSectionRef.current && ecoGrid && ecoLeft && ecoRight) {
          ScrollTrigger.create({
            trigger: ecoGrid,
            start: "top top",
            end: () => `+=${Math.max(0, ecoRight.offsetHeight - window.innerHeight)}`,
            pin: ecoLeft,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          let rafLock = false;
          const updateActiveByScroll = () => {
            if (rafLock) return;
            rafLock = true;
            requestAnimationFrame(() => {
              const targetY = window.innerHeight * 0.5;
              let nextIdx = 0;
              for (let i = 0; i < ecoTitleRefs.current.length; i++) {
                const el = ecoTitleRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const center = rect.top + rect.height / 2;
                if (center <= targetY) nextIdx = i;
                else break;
              }
              if (nextIdx !== activeEcoRef.current) {
                activeEcoRef.current = nextIdx;
                setActiveEcoIdx(nextIdx);
              }
              rafLock = false;
            });
          };

          ScrollTrigger.create({
            trigger: ecoGrid,
            start: "top bottom",
            end: "bottom top",
            onUpdate: updateActiveByScroll,
            onRefresh: updateActiveByScroll,
            invalidateOnRefresh: true,
          });
        }

        // Section 06: SIRNIK 3D Perspective Stacked Slides (CONNECT -> DEVELOP -> BUILD)
        const slides = gsap.utils.toArray<HTMLElement>(".service-slide-wrap");
        slides.forEach((slideWrap, idx) => {
          const inner = slideWrap.querySelector<HTMLElement>(".service-slide-inner");
          const img = slideWrap.querySelector<HTMLElement>(".service-slide-img");
          const isLast = idx === slides.length - 1;

          // Pin each slide except the last one while the next slide rises over it
          if (!isLast && inner) {
            ScrollTrigger.create({
              trigger: slideWrap,
              start: "top top",
              end: () => `+=${window.innerHeight}`,
              pin: true,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });

            // 3D tilt-back into perspective as the next slide covers it
            gsap.to(inner, {
              rotateX: -9,
              scale: 0.88,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: slides[idx + 1],
                start: "top bottom",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          }

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.08 },
              {
                scale: 1.0,
                ease: "none",
                scrollTrigger: {
                  trigger: slideWrap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });

        // Section 07: Staggered vertical parallax on People plates scrolling over sticky backdrop
        const teamOffsets = gsap.utils.toArray<HTMLElement>(".people-stagger-offset");
        teamOffsets.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: i % 2 === 0 ? 48 : -32 },
            {
              y: i % 2 === 0 ? -24 : 24,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });

      // 2B. Mobile & Tablet Scroll-Linked Choreography (< 1024px, natural vertical scroll)
      mm.add("(max-width: 1023px)", () => {
        // Section 02: Scroll-linked word-by-word fly-in
        const words = rootRef.current?.querySelectorAll(".philosophy-word");
        if (words && words.length > 0) {
          gsap.fromTo(
            words,
            { x: 48, opacity: 0.14 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.03,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".philosophy-pin",
                start: "top 86%",
                end: "bottom 45%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Section 06 (Mobile): Scroll-linked CONNECT / DEVELOP / BUILD chapters
        const mobChapters = gsap.utils.toArray<HTMLElement>(".mob-chapter-card");
        mobChapters.forEach((card) => {
          const imgWrap = card.querySelector<HTMLElement>(".mob-chapter-img-wrap");
          const imgInner = card.querySelector<HTMLElement>(".mob-chapter-img-inner");
          const textItems = card.querySelectorAll<HTMLElement>(".mob-chapter-stagger");

          if (imgWrap) {
            gsap.fromTo(
              imgWrap,
              { clipPath: "inset(32% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 38%",
                  scrub: 0.4,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          if (imgInner) {
            gsap.fromTo(
              imgInner,
              { scale: 1.14, yPercent: -5 },
              {
                scale: 1.0,
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (textItems.length > 0) {
            gsap.fromTo(
              textItems,
              { y: 24, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.06,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  end: "top 46%",
                  scrub: 0.4,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });

        // Section 04 (Mobile): Ecosystem accordion rows
        const mobEcoRows = gsap.utils.toArray<HTMLElement>(".mob-eco-row");
        if (mobEcoRows.length > 0) {
          gsap.from(mobEcoRows, {
            y: 16,
            opacity: 0,
            duration: 0.45,
            stagger: 0.03,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".mob-eco-list",
              start: "top 92%",
              once: true,
            },
          });
        }

        // Section 07 (Mobile): Scroll-linked vertical depth on People plates
        const mobPlates = gsap.utils.toArray<HTMLElement>(".people-plate");
        mobPlates.forEach((plate, idx) => {
          gsap.fromTo(
            plate,
            { y: idx % 2 === 0 ? 22 : 30 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: plate,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });

      // 3. Shared Section Reveals & Scroll-Linked Motion (Desktop & Mobile)
      // Section 08A: Featured Opportunities Clip-Path Reveal + Continuous Image Scale
      const oppImgWrap = rootRef.current?.querySelector(".opp-img-reveal");
      const oppImgInner = rootRef.current?.querySelector(".opp-img-inner");
      if (oppImgWrap && oppImgInner) {
        gsap.fromTo(
          oppImgWrap,
          { clipPath: "inset(42% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: oppImgWrap,
              start: "top 92%",
              end: "top 40%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
        gsap.fromTo(
          oppImgInner,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: oppImgWrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Section 08B: Campus Image Scroll-Linked Reveal & Scale
      const campusImgWrap = rootRef.current?.querySelector(".campus-img-reveal");
      const campusImgInner = rootRef.current?.querySelector(".campus-img-inner");
      if (campusImgWrap && campusImgInner) {
        gsap.fromTo(
          campusImgWrap,
          { clipPath: "inset(28% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: campusImgWrap,
              start: "top 92%",
              end: "top 45%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
        gsap.fromTo(
          campusImgInner,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: campusImgWrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Section 09: Join background subtle scroll scale
      const joinBgImg = rootRef.current?.querySelector(".join-bg-img");
      if (joinBgImg) {
        gsap.fromTo(
          joinBgImg,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".join-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.from(".opp-track-item", {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".opp-track-list",
          start: "top 92%",
          once: true,
        },
      });

      gsap.from(".campus-row-item", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".campus-rows-wrap",
          start: "top 92%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".editorial-heading-reveal").forEach((heading) => {
        gsap.from(heading, {
          yPercent: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: heading,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.from(".people-plate", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".people-plates-grid",
          start: "top 92%",
          once: true,
        },
      });

      // Footer: Smooth scroll-linked INTERACTUP wordmark reveal
      const footerEl = document.querySelector("footer");
      const footerWordmark = footerEl?.querySelector<HTMLElement>("[aria-label='INTERACTUP']");
      if (footerEl && footerWordmark) {
        gsap.fromTo(
          footerWordmark,
          { clipPath: "inset(100% 0% 0% 0%)", y: 28 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerWordmark,
              start: "top 98%",
              end: "top 82%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, rootRef);

    return () => {
      cleanupSync();
      ctx.revert();
    };
  }, []);

  const handleSelectEco = (idx: number) => {
    activeEcoRef.current = idx;
    setActiveEcoIdx(idx);
  };

  const handleFormNext = () => {
    if (!formName.trim() || !formEmail.trim()) {
      setFormError("Please enter your name and email address.");
      return;
    }
    setFormError("");
    setFormStep(2);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormDone(true);
  };

  const activeEco = ECOSYSTEMS[activeEcoIdx];
  const activeEcoImage = ECOSYSTEM_IMAGES[activeEcoIdx % ECOSYSTEM_IMAGES.length];

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          SECTION 01 — HEADER & HERO (SIRNIK 5-COL ARCHITECTURAL GRID)
          ===================================================================== */}
      <section className="relative bg-[#0a0a0a] min-h-[calc(100vh-110px)] flex flex-col justify-between border-b border-[#525252]">
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-6 pb-8 flex-1 flex flex-col justify-between gap-12">
          {/* Top Info Band (Cols 1-2, 3-4, 5 dot) */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 border-b border-[#525252] pb-8 text-[15px] leading-[1.35]">
            <div className="md:col-span-2 hero-stagger text-white/90 max-w-md">
              A national youth movement and ecosystem connecting 6,000+
              students, young professionals, and builders across 45+ campus
              chapters.
            </div>

            <div className="md:col-span-2 hero-stagger space-y-1">
              <div className="text-white/60">
                Pan-India + InteractUp International
              </div>
              <button
                type="button"
                onClick={() => setCircleModalOpen(true)}
                className="text-white border-b border-white pb-0.5 hover:opacity-65 transition-opacity"
              >
                Find Your Circle
              </button>
            </div>

            <div className="md:col-span-1 hidden md:flex justify-end items-start hero-stagger">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span>100% Free &amp; Open</span>
                <span className="w-2 h-2 rounded-full bg-white inline-block" />
              </div>
            </div>
          </div>

          {/* Bottom Hero Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5 items-end pt-8">
            {/* Cols 1-2: Editorial 3:2 Thumbnail with Clip Reveal */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <Link
                href="/speaker-booth"
                className="hero-img-reveal group relative block w-full max-w-[300px] aspect-[300/204] overflow-hidden bg-[#141414]"
              >
                <Image
                  src="/images/interactup-stage.jpg"
                  alt="Illustrative editorial photograph of a student speaking circle"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover grayscale contrast-[1.08] transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-black/35 lg:bg-black/40 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:backdrop-blur-[3px] transition-opacity duration-300 flex items-end lg:items-center justify-start lg:justify-center p-4 lg:p-0">
                  <span className="text-xs sm:text-sm font-medium text-white tracking-[-0.02em] border-b border-white pb-0.5">
                    Try 30s Speaker Booth
                  </span>
                </div>
              </Link>
              <div className="hero-stagger mt-2 text-xs text-white/60">
                Illustrative editorial visual
              </div>
            </div>

            {/* Cols 3-5: Oversized Tight Display Headline */}
            <div className="lg:col-span-3 order-1 lg:order-2 space-y-6 lg:space-y-8">
              <h1 className="hero-stagger font-display text-[clamp(2.5rem,5.4vw,5.25rem)] font-medium leading-[1.03] tracking-[-0.03em] text-white">
                Building connections.
                <br />
                Creating possibilities.
              </h1>

              <div className="hero-stagger grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
                <p className="sm:col-span-2 text-[15px] sm:text-[17px] leading-[1.35] text-white/60 max-w-lg">
                  InteractUp brings students, professionals and aspiring
                  entrepreneurs together through a connected ecosystem of
                  learning, leadership, collaboration and opportunity.
                </p>

                <div className="sm:col-span-1 space-y-2">
                  <div className="text-[15px] font-medium text-white">
                    Explore the community
                  </div>
                  <a
                    href="#section-ecosystem"
                    className="group inline-block text-[15px] font-medium text-white pb-1"
                  >
                    <span className="block">Enter the ecosystem</span>
                    <span className="block h-[1px] w-full bg-white mt-1 transition-transform origin-left duration-300 group-hover:scale-x-75" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — OUR PHILOSOPHY (SCRUBBED WORD FLY-IN)
          ===================================================================== */}
      <section className="bg-[#0a0a0a] text-white">
        <div className="philosophy-pin lg:h-[260vh]">
          <div className="lg:sticky lg:top-0 lg:h-screen flex items-center py-20 lg:py-0 overflow-hidden">
            <div className="mx-auto w-full max-w-[1440px] px-5 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                <div className="lg:col-span-1 text-[15px] font-medium text-white/60">
                  OUR PHILOSOPHY
                </div>
                <div className="lg:col-span-4 space-y-8">
                  <h2 className="font-display text-4xl sm:text-5xl xl:text-[64px] font-medium leading-[0.94] tracking-[-0.04em] text-white">
                    Different ambitions.
                    <br />
                    One connected ecosystem.
                  </h2>
                  <p className="text-2xl sm:text-4xl xl:text-[44px] font-medium leading-[1.12] tracking-[-0.02em] text-white max-w-5xl">
                    {PHILOSOPHY_WORDS.map((word, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="philosophy-word inline-block mr-[0.26em] will-change-transform"
                      >
                        {word}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — ATMOSPHERIC PORTRAIT & APPROACH (SIRNIK section_about-next)
          ===================================================================== */}
      <section className="section-about-next relative min-h-[115vh] sm:min-h-[135vh] bg-[#0a0a0a] text-white overflow-hidden flex items-stretch">
        {/* Full-bleed atmospheric background photograph */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/interactup-speaker-closeup.jpg"
            alt="Illustrative atmospheric monochrome portrait representing student leadership"
            fill
            sizes="100vw"
            className="atmo-bg-img object-cover object-top grayscale contrast-[1.14] brightness-[0.65] will-change-transform"
          />
        </div>

        {/* SIRNIK top & bottom gradient vignette blending seamlessly into #0a0a0a */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.45)_52%,#0a0a0a_100%)]"
        />

        {/* Staggered editorial narrative beats over the atmospheric backdrop */}
        <div className="relative z-[2] mx-auto w-full max-w-[1440px] px-5 py-28 sm:py-40 flex flex-col justify-between gap-28 sm:gap-40">
          <div className="atmo-beat max-w-[360px] mx-auto sm:ml-[18%] space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              01 / Observe
            </div>
            <p className="text-lg sm:text-xl leading-[1.35] text-white/90">
              We approach youth leadership through real rooms—watching how
              students speak, listen, and step up when the stage feels safe.
            </p>
          </div>

          <div className="atmo-beat max-w-[380px] mx-auto sm:mr-[16%] space-y-3">
            <h3 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
              Distil.
            </h3>
            <p className="text-base sm:text-lg leading-[1.4] text-white/80">
              Remove academic silos and transactional networking. Replace them
              with zero-ego peers across Engineering, Medical, Law, Management,
              Commerce, and Arts.
            </p>
          </div>

          <div className="atmo-beat max-w-[380px] mx-auto sm:ml-[28%] space-y-3">
            <h3 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
              Execute.
            </h3>
            <p className="text-base sm:text-lg leading-[1.4] text-white/80">
              Clarity turns into capability—through 100% free speaking cohorts,
              Pan-India live audits, and builder syndicates across 45+
              campuses.
            </p>
            <div className="pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              Illustrative editorial visual
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — OUR ECOSYSTEM (EXACT SIRNIK WORKS 2 : 1 : 2 ARCHITECTURE)
          ===================================================================== */}
      <section
        id="section-ecosystem"
        ref={ecoSectionRef}
        className="bg-[#0a0a0a] text-white lg:mb-40"
      >
        <h2 className="sr-only">Our Ecosystem — 13 specialized ecosystems</h2>

        {/* Desktop 2 : 1 : 2 Pinned Split (Matching SIRNIK .section_works) */}
        <div className="eco-desktop-grid hidden lg:grid mx-auto max-w-[1440px] px-5 grid-cols-5 gap-5 items-start">
          {/* Left (Cols 1-2, GSAP Pinned 100vh justify-between) */}
          <div className="eco-left-pin col-span-2 h-screen py-5 flex flex-col justify-between">
            <div className="space-y-6">
              {/* 53vh Image Container with Pure Opacity Crossfade (No Scale) */}
              <div className="relative w-full h-[53vh] overflow-hidden bg-[#141414]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeEco.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeEcoImage}
                      alt={`Illustrative visual for ${activeEco.name}`}
                      fill
                      sizes="40vw"
                      className="object-cover grayscale contrast-[1.06]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 4-Row Metadata Table (SIRNIK .work-detail_list) */}
              <div className="space-y-3 text-[15px] leading-[1.2] font-medium">
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Overview</span>
                  <span className="text-white/60 line-clamp-2">
                    {activeEco.summary}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Category</span>
                  <span className="text-white/60">{activeEco.categoryLabel}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Cadence</span>
                  <span className="text-white/60">{activeEco.cadence}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-[#525252] pt-2">
                  <span className="text-white">Access</span>
                  <span className="text-white/60">{activeEco.access}</span>
                </div>
              </div>
            </div>

            {/* Bottom-Pinned CTA (SIRNIK .works-detail_bottom) */}
            <div>
              <Link
                href={`/ecosystem/${activeEco.slug}`}
                className="group inline-block text-[15px] font-medium text-white pb-1"
              >
                <span className="block">Explore {activeEco.name}</span>
                <span className="block h-[1px] w-full bg-white mt-1 transition-transform origin-left duration-300 group-hover:scale-x-75" />
              </Link>
            </div>
          </div>

          {/* Center (Col 3, Sticky 100vh Vertically Centered Index) */}
          <div className="col-span-1 sticky top-0 h-screen flex items-center justify-end pr-12 xl:pr-20">
            <motion.span
              key={activeEcoIdx}
              initial={{ y: 6, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="inline-block text-[15px] font-medium text-white tabular-nums"
            >
              {String(activeEcoIdx + 1).padStart(2, "0")} / 13
            </motion.span>
          </div>

          {/* Right (Cols 4-5, Borderless Giant Titles + 40vh Sticky Gradient Vignettes) */}
          <div className="eco-right-list col-span-2 relative">
            {/* Sticky 100vh Overlay Wrapper with 40vh Top & Bottom #0a0a0a Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none sticky top-0 z-10 h-screen"
            >
              <div className="h-[40vh] bg-gradient-to-b from-[#0a0a0a] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            </div>

            {/* Titles Pulled Behind 100vh Overlay with 50vh Top/Bottom Padding */}
            <div className="-mt-[100vh] pt-[50vh] pb-[50vh] flex flex-col gap-5">
              {ECOSYSTEMS.map((eco, idx) => {
                const active = idx === activeEcoIdx;
                return (
                  <button
                    key={eco.slug}
                    ref={(el) => {
                      ecoTitleRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => handleSelectEco(idx)}
                    onClick={() => handleSelectEco(idx)}
                    className={`w-full text-left py-2 transition-colors duration-200 ${
                      active ? "text-white" : "text-white/35 hover:text-white/75"
                    }`}
                  >
                    <span className="font-display text-[clamp(2.5rem,4.2vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] block">
                      {eco.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile View: Editorial Header + Tap-Friendly Staggered Accordion */}
        <div className="lg:hidden mx-auto max-w-[1440px] px-5 py-20 space-y-10 border-b border-[#323232]">
          <div className="space-y-4 pb-6 border-b border-[#525252]">
            <div className="text-[15px] text-white/60">OUR ECOSYSTEM</div>
            <div className="flex items-end justify-between gap-4">
              <div className="font-display text-4xl font-medium leading-[0.95] tracking-[-0.03em]">
                13 specialized ecosystems
              </div>
              <Link
                href="/ecosystem"
                className="text-sm text-white border-b border-white pb-0.5 shrink-0"
              >
                View all 13
              </Link>
            </div>
          </div>

          <div className="mob-eco-list divide-y divide-[#727272] border-y border-[#727272]">
            {ECOSYSTEMS.map((eco, idx) => {
              const isOpen = mobileOpenEco === idx;
              return (
                <div key={eco.slug} className="mob-eco-row py-4">
                  <button
                    type="button"
                    onClick={() => setMobileOpenEco(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-baseline justify-between gap-4"
                  >
                    <span
                      className={`font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] ${
                        isOpen ? "text-white" : "text-white/45"
                      }`}
                    >
                      {eco.name}
                    </span>
                    <span className="font-mono text-xs text-white/60 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-4 space-y-4">
                        <p className="text-sm text-white/70 leading-relaxed">
                          {eco.description}
                        </p>
                        <div className="space-y-1.5 text-xs">
                          <div className="grid grid-cols-2 border-t border-[#525252] pt-1.5">
                            <span className="text-white/50">Category</span>
                            <span>{eco.categoryLabel}</span>
                          </div>
                          <div className="grid grid-cols-2 border-t border-[#525252] pt-1.5">
                            <span className="text-white/50">Access</span>
                            <span>{eco.access}</span>
                          </div>
                        </div>
                        <Link
                          href={`/ecosystem/${eco.slug}`}
                          className="inline-block text-sm font-medium text-white border-b border-white pb-0.5"
                        >
                          Explore ecosystem
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — SERVICES INTRO & MIX-BLEND-MODE DIFFERENCE BRIDGE
          ===================================================================== */}
      <section className="relative bg-[#0a0a0a] text-white pt-28 sm:pt-40 pb-20 sm:pb-32 overflow-hidden">
        {/* Large sweeping white calligraphic curve bridging dark -> white Slide 01 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 620"
          fill="none"
          className="pointer-events-none absolute right-0 bottom-0 w-full h-auto max-h-[560px] z-[1]"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 560 C 260 520, 440 160, 790 210 C 1110 255, 1180 480, 1490 120 L 1490 620 L -60 620 Z"
            fill="#ffffff"
          />
        </svg>

        <div className="relative z-[2] mx-auto max-w-[1440px] px-5 space-y-12 mix-blend-difference text-white">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-1 text-[15px]">CORE MOVEMENTS</div>
            <h2 className="lg:col-span-4 font-display text-4xl sm:text-6xl xl:text-[74px] font-medium leading-[0.94] tracking-[-0.04em] max-w-4xl">
              Three movements &mdash; where connection becomes real impact.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            <p className="lg:col-start-3 lg:col-span-2 text-base sm:text-lg leading-[1.4]">
              Every ecosystem inside InteractUp flows through three deliberate
              stages: bringing diverse people into one room, building lasting
              confidence, and executing real-world work together.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — 3D PERSPECTIVE STACKED SLIDES (CONNECT / DEVELOP / BUILD)
          ===================================================================== */}
      <section className="bg-[#0a0a0a]">
        {/* Desktop: 3 Full-Viewport Panels with perspective: 250vw 3D Tilt-Back */}
        <div className="hidden lg:block">
          {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
            <div
              key={`slide-${item.num}`}
              className="service-slide-wrap relative h-screen w-full [perspective:250vw]"
              style={{ zIndex: idx + 1 }}
            >
              <div
                className={`service-slide-inner h-full w-full ${item.bgClass} [transform-style:preserve-3d] [transform-origin:50%_10%] will-change-transform`}
              >
                <div className="h-full mx-auto max-w-[1440px] px-5 py-12 flex flex-col justify-between">
                  {/* Top Title + Index */}
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-[clamp(4.5rem,11vw,10rem)] font-medium leading-[0.88] tracking-[-0.05em]">
                      {item.title}
                    </h3>
                    <span className="font-mono text-2xl font-medium opacity-75 pt-3">
                      {item.num}
                    </span>
                  </div>

                  {/* Bottom 5-Column Band */}
                  <div
                    className={`border-t ${item.borderClass} pt-7 grid grid-cols-5 gap-6 items-end`}
                  >
                    <div className="col-span-1 text-[15px] font-medium opacity-75">
                      Approach
                    </div>

                    <div className="col-span-2 space-y-6 pr-6">
                      <p className={`text-lg leading-[1.38] ${item.mutedClass}`}>
                        {item.description}
                      </p>
                      <Link
                        href={item.ctaHref}
                        className="inline-block text-[15px] font-medium pb-1 group"
                      >
                        <span>{item.ctaLabel}</span>
                        <span
                          className={`block h-[1px] w-full ${item.lineClass} mt-1 transition-transform origin-left duration-300 group-hover:scale-x-75`}
                        />
                      </Link>
                    </div>

                    <div className="col-span-2 relative h-[44vh] max-h-[420px] overflow-hidden bg-[#141414]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="40vw"
                        className="service-slide-img object-cover grayscale contrast-[1.06] will-change-transform"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* SIRNIK breathing space between 3D card stack and Team */}
          <div className="h-[34vh] bg-[#0a0a0a]" />
        </div>

        {/* Mobile Natural-Scrolling Chapter Stack (Scroll-Linked, No Pinning) */}
        <div className="lg:hidden w-full">
          {PHILOSOPHY_PRINCIPLES.map((item) => (
            <div
              key={`mob-${item.num}`}
              className={`mob-chapter-card ${item.bgClass} px-5 py-14 space-y-6`}
            >
              <div className="space-y-2">
                <div className="mob-chapter-stagger font-mono text-xs uppercase tracking-[0.16em] opacity-70">
                  Chapter {item.num} / 03
                </div>
                <h3 className="mob-chapter-stagger font-display text-5xl font-medium leading-[0.94] tracking-[-0.04em]">
                  {item.title}
                </h3>
              </div>

              <div className="mob-chapter-img-wrap relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="100vw"
                  className="mob-chapter-img-inner object-cover grayscale contrast-[1.06]"
                />
              </div>

              <div className={`border-t ${item.borderClass} pt-4 space-y-4`}>
                <p
                  className={`mob-chapter-stagger text-[15px] leading-[1.4] ${item.mutedClass}`}
                >
                  {item.description}
                </p>
                <Link
                  href={item.ctaHref}
                  className="mob-chapter-stagger inline-block text-[15px] font-medium pb-1"
                >
                  <span>{item.ctaLabel}</span>
                  <span
                    className={`block h-[1px] w-full ${item.lineClass} mt-1`}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — OUR PEOPLE (SIRNIK STICKY DUAL-H2 + STAGGERED PLATES)
          ===================================================================== */}
      <section className="relative bg-[#0a0a0a] text-white border-b border-[#323232]">
        <div className="lg:relative lg:min-h-[240vh]">
          {/* Sticky Full-Screen Dual-H2 + Subtle Watermark Backdrop (Desktop) */}
          <div className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col justify-between px-5 py-16 mx-auto max-w-[1440px] overflow-hidden pointer-events-none">
            {/* Faint architectural typographic watermark */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-medium text-[15vw] leading-none tracking-[-0.06em] text-white/[0.03] select-none uppercase"
            >
              INTERACTUP
            </div>

            <div className="relative z-[1] grid grid-cols-5 items-start">
              <div className="col-span-3">
                <div className="text-[15px] text-white/60 mb-3">OUR PEOPLE</div>
                <h2 className="font-display text-6xl xl:text-[84px] font-medium leading-[0.9] tracking-[-0.04em] text-white">
                  Community
                  <br />
                  made visible.
                </h2>
              </div>
              <div className="col-span-2 flex justify-end items-center gap-3 pt-2">
                <span className="text-sm text-white/60">
                  Small circles. Clear intent.
                </span>
                <span className="w-2 h-2 rounded-full bg-white inline-block" />
              </div>
            </div>

            <div className="relative z-[1] flex justify-end items-end">
              <h2 className="font-display text-6xl xl:text-[84px] font-medium leading-[0.9] tracking-[-0.04em] text-white text-right">
                Thinking shaped
                <br />
                into action.
              </h2>
            </div>
          </div>

          {/* Mobile Header */}
          <div className="lg:hidden mx-auto max-w-[1440px] px-5 pt-20 pb-8 space-y-4">
            <div className="text-[15px] text-white/60">OUR PEOPLE</div>
            <h2 className="editorial-heading-reveal font-display text-4xl sm:text-5xl font-medium leading-[0.95] tracking-[-0.04em]">
              Thinking shaped into community.
            </h2>
            <Link
              href="/people"
              className="inline-block text-[15px] text-white border-b border-white pb-0.5"
            >
              All committees
            </Link>
          </div>

          {/* Foreground Scrolling Staggered Cards (Scrolling OVER Sticky Backdrop on Desktop) */}
          <div className="relative z-[2] mx-auto max-w-[1440px] px-5 pb-24 lg:pb-40 lg:-mt-[30vh]">
            <div className="people-plates-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-6 items-start">
              {PEOPLE_AND_COMMITTEES.slice(0, 4).map((person, idx) => (
                <div
                  key={person.id}
                  className={`people-plate ${
                    idx % 2 === 1 ? "people-stagger-offset lg:mt-28" : ""
                  } border border-[#767676] bg-[#0a0a0a] flex flex-col justify-between`}
                >
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#141414]">
                    <Image
                      src={PEOPLE_IMAGES[idx % PEOPLE_IMAGES.length]}
                      alt={`Illustrative visual representing ${person.name}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 24vw"
                      className="object-cover grayscale contrast-[1.08]"
                    />
                    <div className="absolute top-3 left-3 bg-[#0a0a0a]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                      0{idx + 1} &mdash; Illustrative
                    </div>
                  </div>
                  <div className="p-4 border-t border-[#323232]">
                    <p className="text-xs text-white/70 leading-[1.45] line-clamp-3">
                      {person.bio}
                    </p>
                  </div>
                  <div className="bg-white text-[#191919] p-3.5 space-y-0.5">
                    <div className="text-base font-medium tracking-[-0.02em]">
                      {person.name}
                    </div>
                    <div className="text-xs text-[#191919]/70">{person.role}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 hidden lg:flex justify-end">
              <Link
                href="/people"
                className="inline-block text-[15px] text-white border-b border-white pb-0.5 hover:opacity-65 transition-opacity"
              >
                Explore committees &amp; mentors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — FEATURED OPPORTUNITIES & CAMPUS (STICKY PROOF + ROWS)
          ===================================================================== */}
      <section className="bg-[#0a0a0a] text-white py-24 sm:py-36 border-b border-[#323232]">
        <div className="mx-auto max-w-[1440px] px-5 space-y-24 sm:space-y-32">
          {/* 08A: Featured Opportunities */}
          <div className="space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-end">
              <div className="lg:col-span-1 text-[15px] text-white/60">
                FEATURED OPPORTUNITIES
              </div>
              <div className="lg:col-span-3 overflow-hidden pb-[0.14em]">
                <h2 className="editorial-heading-reveal font-display text-4xl sm:text-5xl xl:text-[60px] font-medium leading-[1.0] tracking-[-0.04em]">
                  Opportunities that move ideas forward.
                </h2>
              </div>
              <div className="lg:col-span-1 lg:text-right">
                <Link
                  href="/discover"
                  className="inline-block text-[15px] text-white border-b border-white pb-0.5 hover:opacity-65 transition-opacity"
                >
                  All opportunities
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5 items-start">
              <div className="lg:col-span-3 space-y-5">
                <div className="opp-img-reveal relative aspect-[16/10] overflow-hidden bg-[#141414]">
                  <Image
                    src="/images/interactup-projects.jpg"
                    alt="Illustrative editorial photograph of multidisciplinary team reviewing audit checklists"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="opp-img-inner object-cover grayscale contrast-[1.06]"
                  />
                </div>
                <div className="border-t border-[#525252] pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                  <div>
                    <div className="text-xs text-white/50">
                      {LIVE_PROJECT_TRACKS[0].status}
                    </div>
                    <h3 className="text-2xl font-medium mt-1">
                      {LIVE_PROJECT_TRACKS[0].title}
                    </h3>
                  </div>
                  <p className="sm:col-span-2 text-[15px] text-white/65 leading-[1.35]">
                    {LIVE_PROJECT_TRACKS[0].description}
                  </p>
                </div>
              </div>

              <div className="opp-track-list lg:col-span-2 space-y-8">
                {LIVE_PROJECT_TRACKS.slice(1).map((track, i) => (
                  <div
                    key={track.key}
                    className="opp-track-item border-t border-[#525252] pt-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>
                        0{i + 2} &mdash; {track.cohort}
                      </span>
                      <span>
                        {track.status.includes("Past") ? "Past Track" : "Active"}
                      </span>
                    </div>
                    <h3 className="text-xl font-medium text-white">
                      {track.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-[1.35]">
                      {track.summary}
                    </p>
                    <Link
                      href="/projects"
                      className="inline-block text-sm text-white border-b border-white pb-0.5 pt-1 hover:opacity-65 transition-opacity"
                    >
                      Explore track
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 08B: Campus & Community (Sticky Left Proof + Numbered 001-004 Rows) */}
          <div className="space-y-14 border-t border-[#323232] pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              <div className="lg:col-span-1 text-[15px] text-white/60">
                CAMPUS &amp; COMMUNITY
              </div>
              <div className="lg:col-span-3 overflow-hidden pb-[0.14em]">
                <h2 className="editorial-heading-reveal font-display text-4xl sm:text-5xl xl:text-[60px] font-medium leading-[1.0] tracking-[-0.04em]">
                  Built around people.{" "}
                  <br />
                  Connected across campuses.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-5 items-start">
              <div className="lg:col-span-1 lg:sticky lg:top-8 space-y-5">
                <div className="campus-img-reveal relative aspect-[4/3] overflow-hidden bg-[#141414]">
                  <Image
                    src="/images/interactup-community-wide.jpg"
                    alt="Illustrative editorial photograph of students collaborating on campus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 20vw"
                    className="campus-img-inner object-cover grayscale contrast-[1.06]"
                  />
                </div>
                <div className="space-y-1.5 text-[15px] text-white/75">
                  <div>45+ Campus Chapters</div>
                  <div>6,000+ Members Pan-India</div>
                  <div>New Delhi Immersion</div>
                  <div>100% Free Access</div>
                </div>
                <Link
                  href="/campus"
                  className="inline-block text-[15px] font-medium text-white border-b border-white pb-1 hover:opacity-65 transition-opacity"
                >
                  Explore campus chapters
                </Link>
              </div>

              <div className="campus-rows-wrap lg:col-span-4 space-y-12">
                {CAMPUS_PATHWAYS.map((row) => (
                  <div
                    key={row.num}
                    className="campus-row-item border-t border-[#323232] pt-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-start"
                  >
                    <div className="md:col-span-1 space-y-1">
                      <div className="font-mono text-xs text-white/50">
                        {row.num}
                      </div>
                      <div className="text-[15px] font-medium text-white">
                        {row.title}
                      </div>
                    </div>
                    <p className="md:col-span-3 text-base sm:text-lg leading-[1.35] text-white/75 max-w-xl">
                      {row.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — JOIN INTERACTUP (SIRNIK 2-STEP BLUR-FADE FORM CARD)
          ===================================================================== */}
      <section className="join-section relative bg-[#0a0a0a] text-white py-28 sm:py-40 overflow-hidden">
        <Image
          src="/images/interactup-speaker-closeup.jpg"
          alt=""
          fill
          sizes="100vw"
          className="join-bg-img object-cover grayscale opacity-35"
          aria-hidden="true"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#0a0a0a]/65" />

        <div className="relative z-10 mx-auto max-w-[480px] px-5">
          <div className="bg-white text-[#0a0a0a] p-6 sm:p-8 min-h-[460px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {formDone ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="inline-block rounded-full bg-[#0a0a0a] text-white text-xs font-medium px-3 py-1">
                      Draft Ready (Local Demo)
                    </span>
                    <h2 className="font-display text-3xl sm:text-[42px] font-medium leading-[0.92] tracking-[-0.04em] text-[#000000]">
                      Ready to connect, {formName}.
                    </h2>
                    <p className="text-sm text-[#0a0a0a]/70 leading-relaxed">
                      This preview does not persist submissions to a backend.
                      Send your prepared intro directly via InteractUp&apos;s
                      official WhatsApp desk or join the community group.
                    </p>
                  </div>
                  <div className="space-y-3 pt-4">
                    <a
                      href={`${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                        `Hi InteractUp team, I'm ${formName} (${formEmail}${formOrg ? `, ${formOrg}` : ""}). Interested in: ${formTrack}. ${formNote}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-[#0a0a0a] text-white py-3.5 text-[15px] font-medium"
                    >
                      Send via Official WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormDone(false);
                        setFormStep(1);
                      }}
                      className="text-sm text-[#0a0a0a] border-b border-[#0a0a0a] pb-0.5"
                    >
                      Edit details
                    </button>
                  </div>
                </motion.div>
              ) : formStep === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="inline-block rounded-full bg-[#0a0a0a] text-white text-xs font-medium px-3 py-1">
                      1/2 Steps
                    </span>
                    <h2 className="font-display text-4xl sm:text-[48px] font-medium leading-[0.88] tracking-[-0.04em] text-[#000000]">
                      Let&apos;s build something meaningful together.
                    </h2>
                    <div className="space-y-4 pt-2">
                      <input
                        type="text"
                        placeholder="Your Name"
                        aria-label="Your Name"
                        value={formName}
                        onChange={(e) => {
                          setFormName(e.target.value);
                          if (formError) setFormError("");
                        }}
                        className="w-full py-2 text-lg text-[#0a0a0a] placeholder:text-[#bbbbbb] border-b border-[#0a0a0a]/20 focus:border-[#0a0a0a] bg-transparent outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        aria-label="Email"
                        value={formEmail}
                        onChange={(e) => {
                          setFormEmail(e.target.value);
                          if (formError) setFormError("");
                        }}
                        className="w-full py-2 text-lg text-[#0a0a0a] placeholder:text-[#bbbbbb] border-b border-[#0a0a0a]/20 focus:border-[#0a0a0a] bg-transparent outline-none"
                      />
                      <input
                        type="text"
                        placeholder="College / Organization (Optional)"
                        aria-label="College or Organization"
                        value={formOrg}
                        onChange={(e) => setFormOrg(e.target.value)}
                        className="w-full py-2 text-lg text-[#0a0a0a] placeholder:text-[#bbbbbb] border-b border-[#0a0a0a]/20 focus:border-[#0a0a0a] bg-transparent outline-none"
                      />
                      {formError && (
                        <p className="text-xs text-[#704B43] font-medium">
                          {formError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <button
                      type="button"
                      onClick={handleFormNext}
                      className="w-full bg-[#0a0a0a] text-white py-4 text-[15px] font-medium hover:bg-[#191919] transition-colors"
                    >
                      Next
                    </button>
                    <div className="flex items-center justify-between text-xs text-[#0a0a0a]/60">
                      <span>No spam. Verified community channels only.</span>
                      <Link
                        href="/join"
                        className="text-[#0a0a0a] border-b border-[#0a0a0a] whitespace-nowrap shrink-0"
                      >
                        Full form
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="step2"
                  onSubmit={handleFormSubmit}
                  initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="inline-block rounded-full bg-[#0a0a0a] text-white text-xs font-medium px-3 py-1">
                      2/2 Steps
                    </span>
                    <h2 className="font-display text-3xl sm:text-[40px] font-medium leading-[0.92] tracking-[-0.04em] text-[#000000]">
                      Where would you like to start?
                    </h2>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {JOIN_TRACKS.map((track) => {
                        const selected = formTrack === track;
                        return (
                          <button
                            key={track}
                            type="button"
                            onClick={() => setFormTrack(track)}
                            className={`rounded-full px-3.5 py-2 text-xs font-medium border transition-colors ${
                              selected
                                ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                                : "bg-transparent text-[#0a0a0a] border-[#0a0a0a]/25 hover:border-[#0a0a0a]"
                            }`}
                          >
                            {track}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      rows={3}
                      placeholder="Briefly share your background or what you'd like to collaborate on..."
                      aria-label="Your background or goals"
                      value={formNote}
                      onChange={(e) => setFormNote(e.target.value)}
                      className="w-full py-2 text-sm text-[#0a0a0a] placeholder:text-[#bbbbbb] border-b border-[#0a0a0a]/20 focus:border-[#0a0a0a] bg-transparent outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setFormStep(1)}
                      className="px-5 py-4 text-[15px] font-medium text-[#0a0a0a] border border-[#0a0a0a]/25 hover:border-[#0a0a0a] transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#0a0a0a] text-white py-4 text-[15px] font-medium hover:bg-[#191919] transition-colors"
                    >
                      Prepare Intro
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Find Your Circle Modal */}
      <ModalDialog
        open={circleModalOpen}
        onClose={() => setCircleModalOpen(false)}
        title="Find Your Circle"
        subtitle="Answer 3 quick questions to match with the right InteractUp ecosystem."
      >
        <FindYourCircleWidget onNavigate={() => setCircleModalOpen(false)} />
      </ModalDialog>
    </div>
  );
}
