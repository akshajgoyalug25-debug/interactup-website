"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ATLAS_HUBS, CAMPUS_BENEFITS } from "@/data/interactup";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const DISCIPLINES = [
  {
    index: "01",
    name: "Engineering",
    focus: "Product thinking, AI sprints, and execution beyond lab assignments.",
  },
  {
    index: "02",
    name: "Medical",
    focus: "Clear communication, leadership confidence, and cross-domain perspective.",
  },
  {
    index: "03",
    name: "Law",
    focus: "Structured debate, mock press composure, and persuasive advocacy.",
  },
  {
    index: "04",
    name: "Management",
    focus: "Live audits, market research, case leagues, and corporate readiness.",
  },
  {
    index: "05",
    name: "Commerce",
    focus: "Financial valuations, asset reconciliation, and practical business exposure.",
  },
  {
    index: "06",
    name: "Arts & Sciences",
    focus: "Storytelling, theatre, critical inquiry, and civic community initiatives.",
  },
] as const;

const INVOLVEMENT_PATHWAYS = [
  {
    num: "01",
    title: "Campus chapter participation",
    detail:
      "Join speaking circles, peer sessions, and local campus cohorts connecting your college to InteractUp's wider national network.",
  },
  {
    num: "02",
    title: "Leadership responsibilities",
    detail:
      "Help coordinate campus chapters, organize competitions, and collaborate with InteractUp's National Core, Skill Development, and Corporate Committees.",
  },
  {
    num: "03",
    title: "Community initiatives",
    detail:
      "Contribute to Connect Circles, school outreach through InteractUp Social, and free fluency batches open to hesitant speakers.",
  },
  {
    num: "04",
    title: "Projects and competitions",
    detail:
      "Participate in Pan-India Mystery, Stock, and Fixed Asset Audits, market research drives, AdMack arenas, and managed case competitions.",
  },
  {
    num: "05",
    title: "Collaboration beyond campus",
    detail:
      "Work alongside students from other universities, working professionals, and founders across online global meets and New Delhi immersion cohorts.",
  },
] as const;

export function CampusClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const horizontalWrapRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const campusHubs = useMemo(
    () => ATLAS_HUBS.filter((h) => h.id !== "global-online"),
    []
  );
  const [selectedHubId, setSelectedHubId] = useState(campusHubs[0].id);

  const activeHub =
    campusHubs.find((h) => h.id === selectedHubId) ?? campusHubs[0];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // Hero entrance — timed line and supporting copy reveal
      gsap.from("[data-campus-hero-line]", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.09,
        clearProps: "transform,opacity",
      });

      gsap.from("[data-campus-hero-meta]", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.25,
        stagger: 0.07,
        clearProps: "transform,opacity",
      });

      // Layered hero image reveal + subtle scroll parallax
      gsap.fromTo(
        "[data-campus-hero-img-main]",
        { clipPath: "inset(12% 0% 0% 0%)", scale: 1.05 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
          delay: 0.18,
          clearProps: "clipPath,transform",
        }
      );

      gsap.fromTo(
        "[data-campus-hero-img-inset]",
        { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.9 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          delay: 0.4,
          clearProps: "clipPath,opacity",
        }
      );

      // Subtle scroll-linked parallax on hero imagery (desktop only)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.to("[data-campus-hero-img-main] img", {
          yPercent: 8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-campus-hero-section]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to("[data-campus-hero-img-inset]", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-campus-hero-section]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Pinned horizontal narrative for cross-disciplinary network (desktop only)
        const wrap = horizontalWrapRef.current;
        const track = horizontalTrackRef.current;
        if (wrap && track) {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - wrap.clientWidth + 48);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              pin: true,
              scrub: 0.8,
              start: "top top",
              end: () => `+=${Math.max(getDistance(), 600)}`,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      mm.add("(max-width: 1023px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-campus-discipline]");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-campus-disciplines-wrap]",
              start: "top 92%",
              once: true,
            },
          });
        }
      });

      // Scroll-triggered clip-path image reveals + subtle scale across experience bands
      gsap.utils.toArray<HTMLElement>("[data-campus-image]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.9 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );

        const img = el.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // Editorial text reveals
      gsap.utils.toArray<HTMLElement>("[data-campus-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // Staggered chapter index rows
      const hubRows = gsap.utils.toArray<HTMLElement>("[data-campus-hub-row]");
      if (hubRows.length > 0) {
        gsap.from(hubRows, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.06,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-campus-hub-list]",
            start: "top 92%",
            once: true,
          },
        });
      }

      // Staggered benefits rows
      const benefitRows = gsap.utils.toArray<HTMLElement>("[data-campus-benefit]");
      if (benefitRows.length > 0) {
        gsap.from(benefitRows, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.06,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-campus-benefits-list]",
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

  const scrollToChapters = () => {
    const el = document.getElementById("campus-chapters");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* 01 — HERO SECTION: A Movement That Starts On Campus */}
      <section
        data-campus-hero-section
        className="relative border-b border-[#323232] pt-28 sm:pt-36 pb-16 sm:pb-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-16">
          {/* Top indicator row */}
          <div
            data-campus-hero-meta
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#323232] pb-4 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="text-[#a58a68]">01 / Campus Movement</span>
            <span className="text-[#818181]">
              45+ Campus Chapters &amp; Cities &middot; Pan-India
            </span>
          </div>

          {/* Oversized editorial headline + supporting column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1 className="lg:col-span-8 font-display font-medium tracking-[-0.035em] leading-[1.0] text-white text-[clamp(2.65rem,6.8vw,6.75rem)]">
              <span className="block overflow-hidden pb-1">
                <span data-campus-hero-line className="block">
                  YOUR CAMPUS.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-campus-hero-line className="block text-[#e8e2d8]">
                  YOUR PEOPLE.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-campus-hero-line className="block">
                  YOUR NEXT MOVE.
                </span>
              </span>
            </h1>

            <div className="lg:col-span-4 space-y-6 lg:pb-2">
              <p
                data-campus-hero-meta
                className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[40ch]"
              >
                Bringing students together to speak, lead, collaborate and
                create opportunities that go beyond the classroom.
              </p>

              <div
                data-campus-hero-meta
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={scrollToChapters}
                  className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                >
                  <span>Explore Campus Chapters</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <Link
                  href="/partners?type=college"
                  className="inline-flex items-center gap-2 border border-[#525252] text-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Layered asymmetric editorial image composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pt-2">
            <figure className="lg:col-span-8 space-y-3">
              <div
                data-campus-hero-img-main
                className="relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]"
              >
                <Image
                  src="/images/interactup-community-wide.jpg"
                  alt="Illustrative editorial visual representing student collaboration across campus communities"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                <span>Peer circles &amp; cross-campus dialogue</span>
                <span>Illustrative editorial visual</span>
              </figcaption>
            </figure>

            <figure className="lg:col-span-4 space-y-3">
              <div
                data-campus-hero-img-inset
                className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden border border-[#323232] bg-[#141413]"
              >
                <Image
                  src="/images/interactup-speaker-closeup.jpg"
                  alt="Illustrative editorial visual representing a student speaker addressing peers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                <span>Speaking &amp; leadership</span>
                <span>Illustrative visual</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 02 — CAMPUS CHAPTERS: Verified 45+ Network */}
      <section
        id="campus-chapters"
        className="border-b border-[#323232] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div data-campus-reveal className="lg:col-span-5 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                02 / Campus Chapter Network
              </div>
              <div className="font-display font-medium tracking-[-0.045em] leading-none text-white text-[clamp(4.25rem,11vw,8.5rem)]">
                45+
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#818181]">
                Campus chapters &amp; cities nationwide
              </div>
            </div>

            <div data-campus-reveal className="lg:col-span-7 space-y-5 lg:pb-2">
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.08] text-white text-[clamp(1.85rem,3.6vw,3rem)]">
                A pan-India network connecting metro clusters and Tier-2/3
                campuses alike.
              </h2>
              <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[62ch]">
                Rather than inventing individual college profiles, this index
                presents InteractUp&apos;s verified regional chapter footprint.
                Select a cluster to inspect its focus areas and active programs,
                or explore the interactive globe in Our World.
              </p>
            </div>
          </div>

          {/* Asymmetrical Editorial Chapter Index + Live Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#323232]">
            <div
              data-campus-hub-list
              className="lg:col-span-7 divide-y divide-[#323232] border-b lg:border-b-0 lg:border-r border-[#323232]"
            >
              {campusHubs.map((hub, idx) => {
                const isSelected = hub.id === activeHub.id;
                return (
                  <button
                    key={hub.id}
                    data-campus-hub-row
                    type="button"
                    onClick={() => setSelectedHubId(hub.id)}
                    className={`w-full text-left py-6 sm:py-7 px-3 sm:px-5 grid grid-cols-12 gap-4 items-center transition-colors ${
                      isSelected
                        ? "bg-[#141413] text-white"
                        : "hover:bg-[#0f0f0e] text-white/80"
                    }`}
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-[11px] text-[#818181]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="col-span-8 sm:col-span-9 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68] flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{hub.region}</span>
                      </div>
                      <div className="font-display text-lg sm:text-xl font-medium tracking-[-0.015em] text-white">
                        {hub.name}
                      </div>
                    </div>
                    <div className="col-span-2 flex justify-end">
                      <ArrowUpRight
                        className={`w-4 h-4 transition-colors ${
                          isSelected ? "text-[#a58a68]" : "text-[#818181]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <aside
              aria-live="polite"
              className="lg:col-span-5 bg-[#0e0e0d] p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#323232] pb-4 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#a58a68]">{activeHub.type}</span>
                  <span className="text-[#818181]">{activeHub.latLngLabel}</span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] leading-[1.15] text-white">
                    {activeHub.name}
                  </h3>
                  <p className="text-sm text-[#818181] leading-relaxed">
                    {activeHub.description}
                  </p>
                </div>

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
              </div>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-[#323232]">
                <Link
                  href="/atlas"
                  className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                >
                  <span>Open Our World</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/partners?type=college"
                  className="inline-flex items-center gap-2 border border-[#525252] text-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  <span>Start a Chapter</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 03 — THE CAMPUS EXPERIENCE: Varied Editorial Sequence */}
      <section className="border-b border-[#323232] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-28">
          <div data-campus-reveal className="max-w-3xl space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              03 / The Campus Experience
            </div>
            <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4.4vw,3.75rem)]">
              Learning happens in rooms where students actually speak, build,
              and test ideas.
            </h2>
          </div>

          {/* Band A: Public Speaking & Communication + Debates & Leadership */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <figure className="space-y-3">
                <div
                  data-campus-image
                  className="relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]"
                >
                  <Image
                    src="/images/interactup-stage.jpg"
                    alt="Illustrative editorial visual representing student public speaking and debates"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                  <span>Debates, Turncoat &amp; Weekend Active Showcases</span>
                  <span>Illustrative editorial visual</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-5 space-y-10 lg:pt-4">
              <div data-campus-reveal className="space-y-3 border-t border-[#323232] pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                  A / Public Speaking &amp; Communication
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Conquer stage anxiety through consistent practice.
                </h3>
                <p className="text-sm text-[#818181] leading-relaxed">
                  Small-group certified fluency batches, impromptu speaking
                  drills, and supportive peer feedback help students move from
                  silent hesitation to clear vocal presence—100% free.
                </p>
              </div>

              <div data-campus-reveal className="space-y-3 border-t border-[#323232] pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                  B / Debates &amp; Leadership
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Think on your feet under real room pressure.
                </h3>
                <p className="text-sm text-[#818181] leading-relaxed">
                  Turncoat stance-switching rounds, Extempore battles, Mock
                  Press hot seats, and Theatre circles sharpen composure,
                  argumentation, and collaborative leadership.
                </p>
              </div>
            </div>
          </div>

          {/* Band B: Live Projects + Networking & Community */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-10 order-2 lg:order-1">
              <div data-campus-reveal className="space-y-3 border-t border-[#323232] pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                  C / Live Projects &amp; Practical Exposure
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Field execution beyond classroom case studies.
                </h3>
                <p className="text-sm text-[#818181] leading-relaxed">
                  Vetted student cohorts execute Mystery Audits, Fixed Asset
                  Audits, Stock Audits, and Pan-India market &amp; youth
                  research across 45+ cities—producing real deliverables and
                  verified execution experience.
                </p>
              </div>

              <div data-campus-reveal className="space-y-3 border-t border-[#323232] pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                  D / Networking &amp; Community
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  High-trust friendships, not transactional contacts.
                </h3>
                <p className="text-sm text-[#818181] leading-relaxed">
                  Connect Circles, domain meetups with working professionals,
                  and cross-campus cohorts replace isolation with genuine peer
                  support and zero-ego sharing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <figure className="space-y-3">
                <div
                  data-campus-image
                  className="relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]"
                >
                  <Image
                    src="/images/interactup-projects.jpg"
                    alt="Illustrative editorial visual representing student live project teamwork"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
                  <span>Pan-India audits, research &amp; team execution</span>
                  <span>Illustrative editorial visual</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Band C: Entrepreneurship, Innovation & New Delhi Immersion Highlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-t border-[#323232] pt-14 items-start">
            <div data-campus-reveal className="lg:col-span-6 space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                E / Entrepreneurship &amp; Innovation
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.1] text-white">
                Where campus ideas meet founders, builders, and live feedback.
              </h3>
              <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[54ch]">
                Through Blueprint Syndicate, Start-Up Group pitch arenas, and
                Mind Nutrients hard-skill sprints, students stress-test business
                models, explore AI workflows, and build alongside peers from
                other disciplines.
              </p>
            </div>

            <div
              data-campus-reveal
              className="lg:col-span-6 border border-[#323232] bg-[#10100f] p-7 sm:p-9 space-y-5"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a58a68]">
                Flagship Institutional Cohort
              </div>
              <h4 className="font-display text-2xl font-medium text-white">
                University Immersion Program — New Delhi Edition
              </h4>
              <p className="text-sm text-[#818181] leading-relaxed">
                Customizable multi-day experiential learning cohorts hosted in
                New Delhi combining live market challenges, AdMack, Business
                Pitch, structured behavioral observation, and cultural visits
                such as the Pradhanmantri Sangrahalaya.
              </p>
              <div className="pt-2">
                <Link
                  href="/partners?type=immersion"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#a58a68] transition-colors"
                >
                  <span>Request Immersion Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — MORE THAN A UNIVERSITY: Cross-Disciplinary Horizontal Narrative (Desktop) */}
      <section
        ref={horizontalWrapRef}
        className="border-b border-[#323232] bg-[#0d0d0c] lg:min-h-screen flex flex-col justify-center py-20 lg:py-24 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div data-campus-reveal className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                04 / More Than a University
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4.2vw,3.5rem)]">
                Six disciplines. One shared room.
              </h2>
            </div>
            <p
              data-campus-reveal
              className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed"
            >
              InteractUp breaks the walls between individual colleges and
              degrees—connecting students across every major academic stream so
              collaboration feels like the real world.
            </p>
          </div>

          {/* Horizontal track on desktop, natural grid on mobile/tablet */}
          <div
            ref={horizontalTrackRef}
            data-campus-disciplines-wrap
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap gap-5 lg:gap-6 lg:w-max"
          >
            {DISCIPLINES.map((item) => (
              <article
                key={item.name}
                data-campus-discipline
                className="lg:w-[380px] xl:w-[420px] shrink-0 border border-[#323232] bg-[#0a0a0a] p-7 sm:p-9 flex flex-col justify-between gap-12"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="text-[#a58a68]">{item.index}</span>
                  <span className="text-[#818181]">Academic Stream</span>
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-3xl sm:text-[2.25rem] font-medium tracking-[-0.025em] text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#818181] leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#818181]">
            <span className="w-8 h-px bg-[#a58a68]" aria-hidden="true" />
            <span>Scroll to move across disciplines</span>
          </div>
        </div>
      </section>

      {/* 05 — LEADERSHIP, OPPORTUNITIES & PARTNER COLLEGE BENEFITS */}
      <section className="border-b border-[#323232] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
          {/* Student Participation & Leadership Pathways */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div data-campus-reveal className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                05 / Leadership &amp; Opportunities
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.08] text-white text-[clamp(2rem,3.8vw,3.25rem)]">
                How students step up and get involved.
              </h2>
              <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[44ch]">
                No fabricated titles or guaranteed placements—just clear,
                documented ways students participate, lead peers, and execute
                real community work.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#323232] border-y border-[#323232]">
              {INVOLVEMENT_PATHWAYS.map((path) => (
                <div
                  key={path.num}
                  data-campus-reveal
                  className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-[11px] text-[#a58a68]">
                    {path.num}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-medium text-white">
                      {path.title}
                    </h3>
                    <p className="text-sm text-[#818181] leading-relaxed">
                      {path.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7 Verified Partner College Benefits */}
          <div className="space-y-10 pt-4">
            <div data-campus-reveal className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a58a68]">
                Partner Institutions
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                7 Core Benefits for Partner Colleges
              </h3>
            </div>

            <div
              data-campus-benefits-list
              className="divide-y divide-[#323232] border-y border-[#323232]"
            >
              {CAMPUS_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.id}
                  data-campus-benefit
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-1 font-mono text-[11px] text-[#818181]">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="md:col-span-4 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                      {benefit.kicker}
                    </div>
                    <h4 className="font-display text-lg font-medium text-white">
                      {benefit.title}
                    </h4>
                  </div>
                  <p className="md:col-span-7 text-sm text-[#818181] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — FINAL CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div data-campus-reveal className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              06 / Join the Movement
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-white text-[clamp(2.25rem,5.4vw,4.75rem)]">
              MAKE YOUR CAMPUS PART OF SOMETHING BIGGER.
            </h2>
            <p className="text-base sm:text-lg text-[#818181] leading-relaxed max-w-[54ch]">
              Connect with a community that turns conversations into
              collaboration and ideas into action.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/ecosystem"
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
