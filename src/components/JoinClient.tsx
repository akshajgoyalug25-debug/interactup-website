"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
} from "lucide-react";
import { ECOSYSTEMS, OFFICIAL_LINKS } from "@/data/interactup";
import { ModalDialog } from "@/components/ModalDialog";
import { FindYourCircleWidget } from "@/components/FindYourCircleModal";
import { initGsapScrollTrigger } from "@/lib/gsap-mobile";

const PERSONA_TRACKS = [
  { id: "student", label: "College Student" },
  { id: "professional", label: "Working Professional" },
  { id: "builder", label: "Startup / Builder" },
  { id: "campus-lead", label: "Campus Chapter Lead" },
];

const AUDIENCE_PATHWAYS = [
  {
    personaId: "student",
    num: "01",
    tag: "Students",
    headline: "Build confidence, skills, and real-world execution.",
    description:
      "Access 100% free fluency batches, CV & interview clinics, Pan-India live audits, internships, and official campus chapter leadership across every academic stream.",
    cta: "Start as a Student",
    image: "/images/interactup-stage.jpg",
    imageAlt: "Illustrative visual of students speaking and leading on stage",
    colClass: "lg:col-span-6",
  },
  {
    personaId: "professional",
    num: "02",
    tag: "Working Professionals",
    headline: "Domain circles, meetups, and zero-ego referrals.",
    description:
      "Connect with peers across Engineering, Medical, Law, Management, Finance, and Tech through online & city meetups, Mind Nutrients, and Saving & Investment circles.",
    cta: "Join as a Professional",
    image: "/images/interactup-speaker-closeup.jpg",
    imageAlt: "Illustrative visual of a working professional speaking",
    colClass: "lg:col-span-6",
  },
  {
    personaId: "builder",
    num: "03",
    tag: "Startups & Builders",
    headline: "Test ideas live, pitch, and find co-builders.",
    description:
      "Stress-test business models in Blueprint Syndicate, pitch at Start-Up Group summits, and validate products with an international community of builders.",
    cta: "Join as a Builder",
    image: "/images/interactup-projects.jpg",
    imageAlt: "Illustrative visual of startup builders collaborating",
    colClass: "lg:col-span-12",
  },
] as const;

const JOIN_EXPERIENCES = [
  {
    num: "01",
    title: "Become part of a wider community",
    detail:
      "Step into a 6,000+ member network spanning 45+ campuses and cities alongside judgment-free Connect Circles.",
  },
  {
    num: "02",
    title: "Participate in projects and competitions",
    detail:
      "Join Pan-India Mystery, Stock, and Fixed Asset Audits, market research cohorts, AdMack, and national case leagues.",
  },
  {
    num: "03",
    title: "Develop communication and leadership skills",
    detail:
      "Eliminate stage fear in free weekly Fluency Batches, Turncoat debates, Extempore battles, and Mock Press arenas.",
  },
  {
    num: "04",
    title: "Connect with professionals and other students",
    detail:
      "Collaborate across Engineering, Medical, Law, Management, Commerce, and Arts with working professionals and mentors.",
  },
  {
    num: "05",
    title: "Explore entrepreneurship and international opportunities",
    detail:
      "Prototype inside Blueprint Syndicate, pitch at Start-Up Group summits, and join monthly InteractUp International meets.",
  },
] as const;

export function JoinClient() {
  const searchParams = useSearchParams();
  const initialEcosystem = searchParams.get("ecosystem") ?? "";

  const rootRef = useRef<HTMLDivElement>(null);
  const [persona, setPersona] = useState("student");
  const [selectedEcos, setSelectedEcos] = useState<string[]>(
    initialEcosystem && ECOSYSTEMS.some((e) => e.slug === initialEcosystem)
      ? [initialEcosystem]
      : ["fluency-weekend-sessions"]
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [stream, setStream] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [circleOpen, setCircleOpen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const cleanupSync = initGsapScrollTrigger();

    const ctx = gsap.context(() => {
      // 01. Energetic Hero Entrance
      gsap.from("[data-join-hero-line]", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        clearProps: "transform",
      });

      gsap.from("[data-join-hero-meta]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        delay: 0.2,
        stagger: 0.07,
        clearProps: "transform,opacity",
      });

      // Expanding hero community frame on scroll
      const heroFrame = root.querySelector<HTMLElement>(".join-hero-frame");
      if (heroFrame) {
        gsap.fromTo(
          heroFrame,
          { clipPath: "inset(8% 6% 8% 6%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: heroFrame,
              start: "top 88%",
              end: "top 32%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 02. Directional pathway transitions
      gsap.utils.toArray<HTMLElement>("[data-join-pathway]").forEach((card, i) => {
        const dir = i === 0 ? -28 : i === 1 ? 28 : 0;
        const yFrom = i === 2 ? 28 : 0;
        gsap.from(card, {
          x: dir,
          y: yFrom,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });

      // 03. Experience rows staggered slide
      const expRows = gsap.utils.toArray<HTMLElement>("[data-join-exp]");
      if (expRows.length > 0) {
        gsap.from(expRows, {
          x: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-join-exp-list]",
            start: "top 88%",
            once: true,
          },
        });
      }

      // 05. Closing background subtle scale
      const closingBg = root.querySelector<HTMLElement>(".join-closing-bg");
      if (closingBg) {
        gsap.fromTo(
          closingBg,
          { scale: 1.1 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".join-closing-section",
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

  const toggleEco = (slug: string) => {
    setSelectedEcos((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const selectPathwayAndScroll = (personaId: string) => {
    setPersona(personaId);
    setSubmitted(false);
    const el = document.getElementById("join-application");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (selectedEcos.length === 0) {
      next.ecos = "Please select at least one ecosystem to start with.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div ref={rootRef} className="bg-[#0a0a0a] text-white overflow-x-clip">
      {/* =====================================================================
          01 — HERO: THERE'S A PLACE FOR YOU HERE.
          ===================================================================== */}
      <section className="border-b border-[#323232] pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 space-y-12">
          <div
            data-join-hero-meta
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#323232] pb-4 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="text-[#a58a68]">
              01 / Join InteractUp &mdash; 100% Free
            </span>
            <span className="text-[#818181]">
              6,000+ Members &middot; 13 Ecosystems
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <h1 className="lg:col-span-8 font-display font-medium tracking-[-0.035em] leading-[0.98] text-white text-[clamp(2.65rem,6.6vw,6.5rem)]">
              <span className="block overflow-hidden pb-1">
                <span data-join-hero-line className="block">
                  THERE&apos;S A PLACE
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-join-hero-line className="block text-[#e8e2d8]">
                  FOR YOU HERE.
                </span>
              </span>
            </h1>

            <div className="lg:col-span-4 space-y-6 lg:pb-2">
              <p
                data-join-hero-meta
                className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[40ch]"
              >
                Find your people. Discover your potential. Start building
                something meaningful.
              </p>

              <div data-join-hero-meta className="flex flex-wrap gap-3">
                <a
                  href="#join-application"
                  className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                >
                  <span>Start Application</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setCircleOpen(true)}
                  className="inline-flex items-center gap-2 border border-[#525252] text-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[#a58a68]" aria-hidden="true" />
                  <span>Find Your Circle</span>
                </button>
              </div>
            </div>
          </div>

          <figure className="space-y-3">
            <div className="join-hero-frame relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden border border-[#323232] bg-[#141413]">
              <Image
                src="/images/interactup-community-wide.jpg"
                alt="Illustrative editorial visual representing students collaborating across the InteractUp community"
                fill
                priority
                sizes="100vw"
                className="object-cover grayscale contrast-[1.08]"
              />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#818181]">
              <span>Students, working professionals &amp; builders</span>
              <span>Illustrative editorial visual</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =====================================================================
          02 — FIND YOUR PLACE (3 INTERACTIVE AUDIENCE PATHWAYS)
          ===================================================================== */}
      <section className="border-b border-[#323232] py-20 sm:py-28 bg-[#0d0d0c]">
        <div className="mx-auto max-w-[1440px] px-5 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                02 / Find Your Place
              </div>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4vw,3.5rem)]">
                Choose your pathway to pre-fill the application.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#818181] leading-relaxed">
              Select the track that matches where you are right now. Your role
              will automatically be selected in the form below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {AUDIENCE_PATHWAYS.map((pathway) => {
              const isSelected = persona === pathway.personaId;
              const isWide = pathway.colClass === "lg:col-span-12";
              return (
                <div
                  key={pathway.personaId}
                  data-join-pathway
                  className={`${pathway.colClass} border transition-colors ${
                    isSelected
                      ? "border-[#a58a68] bg-[#141413]"
                      : "border-[#323232] bg-[#0a0a0a] hover:border-[#525252]"
                  } p-6 sm:p-8 ${
                    isWide
                      ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                      : "flex flex-col justify-between gap-6"
                  }`}
                >
                  <div
                    className={
                      isWide ? "lg:col-span-5 order-2 lg:order-1" : ""
                    }
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#323232] bg-[#141413]">
                      <Image
                        src={pathway.image}
                        alt={pathway.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover grayscale contrast-[1.08]"
                      />
                    </div>
                  </div>

                  <div
                    className={`${
                      isWide ? "lg:col-span-7 order-1 lg:order-2" : ""
                    } space-y-5 flex-1 flex flex-col justify-between`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span className="text-[#a58a68]">
                          {pathway.num} / {pathway.tag}
                        </span>
                        {isSelected && (
                          <span className="text-white">Selected Role</span>
                        )}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                        {pathway.headline}
                      </h3>
                      <p className="text-sm text-[#818181] leading-relaxed">
                        {pathway.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          selectPathwayAndScroll(pathway.personaId)
                        }
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                          isSelected
                            ? "bg-white text-[#0a0a0a] border-white font-medium"
                            : "bg-transparent text-white border-[#525252] hover:border-white"
                        }`}
                      >
                        <span>{pathway.cta}</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 — WHAT HAPPENS WHEN YOU JOIN?
          ===================================================================== */}
      <section className="border-b border-[#323232] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              03 / What Happens When You Join
            </div>
            <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2rem,4vw,3.5rem)]">
              Five verified ways members grow inside InteractUp.
            </h2>
          </div>

          <div
            data-join-exp-list
            className="divide-y divide-[#323232] border-y border-[#323232]"
          >
            {JOIN_EXPERIENCES.map((exp) => (
              <div
                key={exp.num}
                data-join-exp
                className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
              >
                <span className="lg:col-span-1 font-mono text-xs text-[#a58a68]">
                  {exp.num}
                </span>
                <h3 className="lg:col-span-5 font-display text-xl sm:text-2xl font-medium text-white">
                  {exp.title}
                </h3>
                <p className="lg:col-span-6 text-sm sm:text-base text-[#818181] leading-relaxed">
                  {exp.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 — YOUR JOURNEY STARTS HERE (DISTRACTION-FREE APPLICATION FORM)
          ===================================================================== */}
      <section
        id="join-application"
        className="border-b border-[#323232] py-20 sm:py-28 bg-[#0c0c0b]"
      >
        <div className="mx-auto max-w-[1440px] px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
                  04 / Your Journey Starts Here
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
                  Prepare your free community introduction.
                </h2>
              </div>

              <div className="border border-[#323232] bg-[#0a0a0a] p-6 sm:p-10">
                {submitted ? (
                  <div
                    className="space-y-6 py-4"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="inline-flex items-center gap-2 border border-[#a58a68] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a58a68]">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Application Draft Ready (Local Demo)</span>
                    </div>
                    <h3 className="font-display text-3xl font-medium text-white">
                      Ready to join, {fullName}.
                    </h3>
                    <p className="text-sm sm:text-base text-[#818181] leading-relaxed max-w-[58ch]">
                      This preview does not submit data to a backend server. To
                      join InteractUp for free right now, enter the official
                      WhatsApp community or send your prepared intro directly to
                      our team.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={OFFICIAL_LINKS.whatsappCommunity}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
                      >
                        <span>Join Official WhatsApp Community</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href={`${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                          `Hi InteractUp team, I'm ${fullName} (${persona}, ${email}${city ? `, ${city}` : ""}${stream ? `, ${stream}` : ""}). I'd like to join: ${selectedEcos.join(", ")}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#525252] text-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                      >
                        <span>Send Intro via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <Link
                        href="/speaker-booth"
                        className="inline-flex items-center gap-2 border border-[#323232] text-[#a58a68] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] hover:border-[#a58a68] transition-colors"
                      >
                        <span>Try 30s Speaker Booth</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    {/* Step 1: Persona */}
                    <div className="space-y-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a58a68]">
                        1. Select Your Role
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {PERSONA_TRACKS.map((p) => {
                          const active = persona === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setPersona(p.id)}
                              aria-pressed={active}
                              className={`min-h-[48px] px-3 py-2.5 border font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                                active
                                  ? "bg-white text-[#0a0a0a] border-white font-medium"
                                  : "bg-[#141413] text-[#818181] border-[#323232] hover:border-[#525252] hover:text-white"
                              }`}
                            >
                              {p.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Ecosystems */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a58a68]">
                          2. Choose Ecosystems ({selectedEcos.length} selected)
                        </span>
                        <button
                          type="button"
                          onClick={() => setCircleOpen(true)}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 hover:text-[#a58a68] transition-colors"
                        >
                          <Compass className="w-3.5 h-3.5 text-[#a58a68]" aria-hidden="true" />
                          <span>Not sure? Find Your Circle</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ECOSYSTEMS.map((eco) => {
                          const checked = selectedEcos.includes(eco.slug);
                          return (
                            <button
                              key={eco.slug}
                              type="button"
                              onClick={() => {
                                toggleEco(eco.slug);
                                if (errors.ecos) {
                                  setErrors((p) => ({ ...p, ecos: "" }));
                                }
                              }}
                              aria-pressed={checked}
                              className={`text-left px-3.5 py-2.5 border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${
                                checked
                                  ? "bg-[#141413] border-[#a58a68] text-white font-medium"
                                  : "bg-transparent border-[#323232] text-[#818181] hover:border-[#525252] hover:text-white"
                              }`}
                            >
                              <span>{eco.name}</span>
                              {checked && (
                                <Check
                                  className="w-3.5 h-3.5 text-[#a58a68] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {errors.ecos && (
                        <p className="text-xs text-[#e07a5f] font-medium">
                          {errors.ecos}
                        </p>
                      )}
                    </div>

                    {/* Step 3: Details */}
                    <div className="space-y-5 pt-4 border-t border-[#323232]">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a58a68]">
                        3. Your Details
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="join-name"
                            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181] mb-2"
                          >
                            Full Name *
                          </label>
                          <input
                            id="join-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (errors.fullName) {
                                setErrors((p) => ({ ...p, fullName: "" }));
                              }
                            }}
                            aria-invalid={Boolean(errors.fullName)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#141413] border border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
                            placeholder="Your full name"
                          />
                          {errors.fullName && (
                            <p className="text-xs text-[#e07a5f] font-medium mt-1.5">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="join-email"
                            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181] mb-2"
                          >
                            Email Address *
                          </label>
                          <input
                            id="join-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) {
                                setErrors((p) => ({ ...p, email: "" }));
                              }
                            }}
                            aria-invalid={Boolean(errors.email)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#141413] border border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
                            placeholder="you@example.com"
                          />
                          {errors.email && (
                            <p className="text-xs text-[#e07a5f] font-medium mt-1.5">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="join-city"
                            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181] mb-2"
                          >
                            City / Country
                          </label>
                          <input
                            id="join-city"
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#141413] border border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
                            placeholder="e.g. Delhi NCR, Pune, London"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="join-stream"
                            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#818181] mb-2"
                          >
                            Stream / Domain
                          </label>
                          <input
                            id="join-stream"
                            type="text"
                            value={stream}
                            onChange={(e) => setStream(e.target.value)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#141413] border border-[#323232] focus:border-white text-sm text-white placeholder:text-[#818181] outline-none"
                            placeholder="Engineering, Law, Finance, Startup..."
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="submit"
                        className="w-full min-h-[52px] px-6 py-3.5 bg-white text-[#0a0a0a] font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#e8e2d8] transition-colors"
                      >
                        Prepare Free Community Intro
                      </button>
                      <p className="font-mono text-[10px] text-[#818181] text-center">
                        Local demo preview: prepares a direct WhatsApp intro or
                        community link without storing form data on a server.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Minimal Editorial Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:pt-16">
              <div className="border border-[#323232] bg-[#0a0a0a] p-7 space-y-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a58a68]">
                  100% Free Global Access
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Why 6,000+ members stay.
                </h3>
                <ul className="space-y-3 text-sm text-[#818181] border-t border-[#323232] pt-4">
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-[#a58a68]">
                      &mdash;
                    </span>
                    <span>Zero membership fees for students &amp; speakers</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-[#a58a68]">
                      &mdash;
                    </span>
                    <span>Weekly Fluency Batches &amp; Turncoat debates</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-[#a58a68]">
                      &mdash;
                    </span>
                    <span>Pan-India Live Projects across 45+ cities</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-[#a58a68]">
                      &mdash;
                    </span>
                    <span>Monthly InteractUp International global meets</span>
                  </li>
                </ul>
              </div>

              <div className="border border-[#323232] bg-[#0a0a0a] p-7 space-y-4">
                <h3 className="font-display text-xl font-medium text-white">
                  Not sure where to start?
                </h3>
                <p className="text-sm text-[#818181] leading-relaxed">
                  Use our quick Find Your Circle matcher to get a tailored
                  recommendation across all 13 ecosystems.
                </p>
                <button
                  type="button"
                  onClick={() => setCircleOpen(true)}
                  className="w-full min-h-[46px] px-4 py-2.5 border border-[#525252] text-white font-mono text-[11px] uppercase tracking-[0.14em] hover:border-white transition-colors"
                >
                  Open Find Your Circle
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 — FINAL INVITATION: YOUR NEXT CHAPTER STARTS WITH ONE STEP.
          ===================================================================== */}
      <section className="join-closing-section relative py-28 sm:py-36 overflow-hidden">
        <Image
          src="/images/interactup-stage.jpg"
          alt=""
          fill
          sizes="100vw"
          className="join-closing-bg object-cover grayscale opacity-20"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,rgba(10,10,10,0.68)_50%,#0a0a0a_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5">
          <div className="max-w-4xl space-y-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a58a68]">
              05 / Final Invitation
            </div>
            <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.25rem,5.2vw,4.75rem)]">
              YOUR NEXT CHAPTER STARTS WITH ONE STEP.
            </h2>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-[54ch]">
              Join a community that moves forward together.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#e8e2d8] transition-colors"
              >
                <span>Join Official WhatsApp Community</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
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
        subtitle="Match with the right InteractUp ecosystems in two quick steps."
      >
        <FindYourCircleWidget onNavigate={() => setCircleOpen(false)} />
      </ModalDialog>
    </div>
  );
}
