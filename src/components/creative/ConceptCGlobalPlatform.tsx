"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Building2, CheckCircle2 } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { TextScramble } from "@/components/ui/text-scramble";
import { Tilt } from "@/components/ui/tilt";
import { BorderBeam } from "@/components/ui/border-beam";
import { EcosystemNodeGraph } from "@/components/creative/EcosystemNodeGraph";

export function ConceptCGlobalPlatform({ compact = false }: { compact?: boolean }) {
  return (
    <div className="bg-navy text-ivory overflow-hidden">
      {/* 1. CINEMATIC GLOBAL INNOVATION HERO */}
      <section className={`relative border-b border-navy-border overflow-hidden ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20 sm:py-26"}`}>
        <Spotlight className="from-blue/25 via-lime/10 to-transparent" size={420} />

        <div className="relative z-10 mx-auto max-w-7xl space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TextScramble
              as="span"
              className="text-xs font-bold uppercase tracking-[0.2em] text-blue"
            >
              CONCEPT C // GLOBAL INNOVATION PLATFORM
            </TextScramble>
            <span className="text-xs font-semibold text-ivory/65">
              India &bull; 45+ Campuses &bull; Global Online Cohorts
            </span>
          </div>

          <div className={`grid gap-10 items-center ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`space-y-6 ${compact ? "" : "lg:col-span-7"}`}>
              <h1 className={`font-display font-bold tracking-tight leading-[1.01] ${compact ? "text-4xl" : "text-5xl sm:text-6xl lg:text-[4.5rem]"}`}>
                Structured talent, speaking &amp;{" "}
                <span className="font-editorial italic font-normal text-lime">
                  live execution
                </span>{" "}
                at national scale.
              </h1>
              <p className="text-base sm:text-lg text-ivory/80 max-w-2xl leading-relaxed">
                Uniting 6,000+ students and working professionals with
                universities, corporate audit partners, and international
                delegates across 13 specialized ecosystems.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue text-ivory font-display font-semibold text-sm hover:bg-blue/90 transition-colors"
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Partner With InteractUp</span>
                </Link>
                <Link
                  href="/atlas"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-navy-border text-ivory font-display font-medium text-sm hover:border-lime hover:text-lime transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Network Atlas</span>
                </Link>
              </div>
            </div>

            <div className={compact ? "" : "lg:col-span-5"}>
              <Tilt rotationFactor={6}>
                <div className="relative rounded-2xl overflow-hidden border border-navy-border bg-navy-light p-3">
                  <BorderBeam size={90} duration={8} colorFrom="#5267FF" colorTo="#C6F36A" />
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                    <Image
                      src="/images/interactup-community-wide.jpg"
                      alt="Students collaborating across disciplines in an atrium"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-3">
                    {[
                      { v: "6,000+", l: "Members" },
                      { v: "45+", l: "Campuses" },
                      { v: "13", l: "Ecosystems" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-lg bg-navy p-3 text-center border border-navy-border">
                        <div className="font-display text-lg font-bold text-lime">{s.v}</div>
                        <div className="text-[10px] uppercase tracking-[0.12em] text-ivory/60">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL & STUDENT ARCHITECTURE (LIGHT IVORY) */}
      <section className={`bg-ivory text-navy border-b border-navy/10 ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
              Institutional &amp; Corporate Pathways
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              Built for campuses, companies, and global cohorts.
            </h2>
          </div>

          <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-3"}`}>
            {[
              {
                tag: "Universities",
                title: "Official College Chapters & New Delhi Immersion",
                points: [
                  "Campus competitions & R&D integration",
                  "Multi-day New Delhi immersion sprints",
                  "International delegation pathways",
                ],
                href: "/campus",
                cta: "Campus Partnerships",
              },
              {
                tag: "Companies",
                title: "Pan-India Live Audits & Market Research",
                points: [
                  "Mystery, Stock & Fixed Asset Audits",
                  "45+ city primary youth research",
                  "Managed national case competitions",
                ],
                href: "/projects",
                cta: "Commission Live Projects",
              },
              {
                tag: "Students & Builders",
                title: "100% Free Speaking & Execution Tracks",
                points: [
                  "Weekly certified Fluency Batches",
                  "Mind Nutrients (AI & Valuations)",
                  "Blueprint Syndicate & Start-Up Group",
                ],
                href: "/discover",
                cta: "Discover Opportunities",
              },
            ].map((col) => (
              <div
                key={col.tag}
                className="rounded-2xl bg-white border border-navy/10 p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-navy text-lime text-xs font-bold uppercase tracking-[0.12em]">
                    {col.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    {col.title}
                  </h3>
                  <ul className="space-y-2">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-navy/80">
                        <CheckCircle2 className="w-4 h-4 text-blue shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={col.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
                >
                  <span>{col.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 13-ECOSYSTEM NODE NETWORK (DARK NAVY) */}
      <section className={`bg-navy text-ivory ${compact ? "px-5 py-12" : "px-6 sm:px-10 lg:px-16 py-20"}`}>
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
              13 Connected Ecosystems
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              Explore the complete ecosystem graph
            </h2>
          </div>
          <EcosystemNodeGraph compact={compact} />
        </div>
      </section>
    </div>
  );
}
