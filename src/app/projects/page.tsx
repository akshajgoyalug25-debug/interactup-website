import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Rocket } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { LIVE_PROJECT_TRACKS } from "@/data/interactup";

export const metadata: Metadata = {
  title: "Pan-India Live Projects",
  description:
    "Explore InteractUp's Pan-India Live Projects—Mystery Audits, Fixed Asset Audits, Stock Audits, Market & Youth Research, Campus Activation, and Corporate Competitions.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Real-World Execution • 45+ Cities"
        title="Hands-on Live Projects"
        serifAccent="beyond textbooks."
        description="Vetted multidisciplinary cohorts execute structured on-ground assignments across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs."
        variant="dark"
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/discover/pan-india-live-audits-cohort"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
          >
            <span>Join Student Execution Cohort</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/partners?type=live-project"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-navy-border text-ivory font-display font-medium text-sm hover:border-ivory/50 transition-colors"
          >
            <span>Commission a Live Project</span>
          </Link>
        </div>
      </PageHeader>

      {/* 6 Live Project Tracks (Light) */}
      <section className="bg-ivory text-navy border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {LIVE_PROJECT_TRACKS.map((track) => (
              <article
                key={track.key}
                className="rounded-2xl bg-white border border-navy/10 p-7 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-navy text-lime text-xs font-bold uppercase tracking-[0.1em]">
                      {track.status}
                    </span>
                    <span className="text-xs font-medium text-navy/60">
                      {track.cohort}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-navy">
                    {track.title}
                  </h2>

                  <p className="text-sm sm:text-base text-navy/75 leading-relaxed">
                    {track.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {track.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2 text-sm text-navy/85"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-blue shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-navy/10 flex flex-wrap items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-coral mr-1" aria-hidden="true" />
                  {track.cities.map((city) => (
                    <span
                      key={city}
                      className="px-2.5 py-1 rounded-md bg-ivory text-xs font-medium text-navy/80"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Startup Launchpad & Blueprint Syndicate (Dark) */}
      <section className="bg-navy text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                <Rocket className="w-4 h-4" aria-hidden="true" />
                <span>Startups &amp; Builders</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Blueprint Syndicate &amp; Start-Up Group
              </h2>
              <p className="text-base text-ivory/80 leading-relaxed">
                Beyond corporate field audits, InteractUp&apos;s execution track
                gives student builders and early-stage founders a live testing
                ground—prototyping business models, pitching at summits, and
                validating ideas internationally.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/ecosystem/blueprint-syndicate"
                className="px-5 py-3 rounded-xl bg-coral text-navy font-display font-semibold text-sm hover:bg-coral/90 transition-colors"
              >
                Explore Blueprint Syndicate
              </Link>
              <Link
                href="/ecosystem/startup-group"
                className="px-5 py-3 rounded-xl border border-navy-border text-ivory font-display font-semibold text-sm hover:border-lime hover:text-lime transition-colors"
              >
                Explore Start-Up Group
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
