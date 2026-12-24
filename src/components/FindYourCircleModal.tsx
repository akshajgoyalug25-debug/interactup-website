"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { ECOSYSTEMS, OPPORTUNITIES } from "@/data/interactup";

type Persona = "student" | "professional" | "builder" | "campus";
type Goal = "speaking" | "projects" | "startup" | "careers" | "community";

interface Recommendation {
  ecosystems: string[];
  opportunities: string[];
  summary: string;
}

function getRecommendation(persona: Persona, goal: Goal): Recommendation {
  if (goal === "speaking") {
    return {
      ecosystems: ["fluency-weekend-sessions", "theatre-group", "core-student-community"],
      opportunities: ["certified-fluency-speaking-batch", "interactup-international-delegate"],
      summary:
        "Start in the 30-Second Speaker Booth for an instant baseline, then join weekly 100% free Fluency Batches and Turncoat debates.",
    };
  }
  if (goal === "projects" || persona === "campus") {
    return {
      ecosystems: ["live-projects", "core-student-community", "interactup-social"],
      opportunities: ["pan-india-live-audits-cohort", "college-chapter-leadership"],
      summary:
        "Step into real-world execution through Pan-India Live Projects (Mystery, Stock & Fixed Asset Audits) or launch an official Campus Chapter.",
    };
  }
  if (goal === "startup" || persona === "builder") {
    return {
      ecosystems: ["startup-group", "blueprint-syndicate", "mind-nutrients"],
      opportunities: ["startup-launchpad-pitch-arena", "mind-nutrients-peer-fellowship"],
      summary:
        "Stress-test your business model in Blueprint Syndicate, pitch in Start-Up Group arenas, and sharpen strategy in Mind Nutrients.",
    };
  }
  if (goal === "careers" || persona === "professional") {
    return {
      ecosystems: ["interactup-professionals", "linkedin-personal-branding", "mind-nutrients"],
      opportunities: ["linkedin-cv-career-clinic", "mind-nutrients-peer-fellowship"],
      summary:
        "Join domain circles across Tech, Finance, Law, Medical & Management, optimize your LinkedIn positioning, and trade zero-ego referrals.",
    };
  }
  return {
    ecosystems: ["connect-circle", "interactup-international", "inspire-talk"],
    opportunities: ["interactup-international-delegate", "certified-fluency-speaking-batch"],
    summary:
      "Build genuine friendships in Connect Circle and connect across borders in InteractUp International's monthly global meets.",
  };
}

export function FindYourCircleWidget({ onNavigate }: { onNavigate?: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [persona, setPersona] = useState<Persona>("student");
  const [goal, setGoal] = useState<Goal>("speaking");

  const rec = getRecommendation(persona, goal);
  const matchedEcosystems = ECOSYSTEMS.filter((e) => rec.ecosystems.includes(e.slug));
  const matchedOpportunities = OPPORTUNITIES.filter((o) =>
    rec.opportunities.includes(o.slug)
  );

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-ivory/60">
        <span>Step {step} of 3</span>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                s <= step ? "bg-lime" : "bg-navy-border"
              }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-ivory">
            Which best describes where you are right now?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: "student" as const, label: "College Student", sub: "Engineering, Medical, Law, Mgmt, Commerce & Arts" },
              { id: "professional" as const, label: "Working Professional", sub: "Domain circles, meetups & career moves" },
              { id: "builder" as const, label: "Startup / Builder", sub: "Testing ideas, MVPs & pitch arenas" },
              { id: "campus" as const, label: "Campus Lead / Faculty", sub: "Launching a chapter or immersion" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPersona(item.id);
                  setStep(2);
                }}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  persona === item.id
                    ? "border-lime bg-navy-light"
                    : "border-navy-border hover:border-ivory/40 bg-navy-light/40"
                }`}
              >
                <div className="font-display font-semibold text-ivory">{item.label}</div>
                <div className="text-xs text-ivory/65 mt-1">{item.sub}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-ivory">
            What do you want to unlock first?
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {[
              { id: "speaking" as const, label: "Conquer stage fear & master impromptu speaking" },
              { id: "projects" as const, label: "Execute Pan-India live projects & audits" },
              { id: "startup" as const, label: "Build, test & pitch startup ideas" },
              { id: "careers" as const, label: "Hard skills (AI, Valuations), LinkedIn & referrals" },
              { id: "community" as const, label: "Genuine friendships & global youth meets" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setGoal(item.id);
                  setStep(3);
                }}
                className="text-left p-3.5 rounded-xl border border-navy-border hover:border-lime bg-navy-light/50 text-sm font-medium text-ivory transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-lime shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-xs text-ivory/60 hover:text-ivory underline"
          >
            ← Back to Step 1
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-navy-light border border-lime/40 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-lime">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Your Recommended InteractUp Circle</span>
            </div>
            <p className="text-sm text-ivory/85 leading-relaxed">{rec.summary}</p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs uppercase tracking-[0.14em] text-ivory/55 font-semibold">
              Matched Ecosystems
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {matchedEcosystems.map((eco) => (
                <Link
                  key={eco.slug}
                  href={`/ecosystem/${eco.slug}`}
                  onClick={onNavigate}
                  className="p-3 rounded-xl border border-navy-border hover:border-lime bg-navy-light/40 transition-colors"
                >
                  <div className="text-[11px] text-lime font-medium">{eco.kicker}</div>
                  <div className="font-display font-semibold text-sm text-ivory mt-0.5">
                    {eco.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs uppercase tracking-[0.14em] text-ivory/55 font-semibold">
              Next Step Opportunities
            </div>
            <div className="grid grid-cols-1 gap-2">
              {matchedOpportunities.map((opp) => (
                <Link
                  key={opp.slug}
                  href={`/discover/${opp.slug}`}
                  onClick={onNavigate}
                  className="p-3 rounded-xl border border-navy-border hover:border-blue bg-navy-light/40 flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <div className="font-display font-semibold text-sm text-ivory">
                      {opp.title}
                    </div>
                    <div className="text-xs text-ivory/65">{opp.format} • {opp.cost}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-navy-border">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs text-ivory/70 hover:text-ivory"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retake questionnaire</span>
            </button>
            <div className="flex gap-2">
              <Link
                href="/speaker-booth"
                onClick={onNavigate}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-navy-border text-ivory hover:border-coral"
              >
                Try 30s Booth
              </Link>
              <Link
                href="/join"
                onClick={onNavigate}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-lime text-navy"
              >
                Join Free Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
