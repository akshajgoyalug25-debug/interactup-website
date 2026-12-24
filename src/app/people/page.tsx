import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PEOPLE_AND_COMMITTEES } from "@/data/interactup";

export const metadata: Metadata = {
  title: "People & National Committees",
  description:
    "Meet the certified trainers, National Core Committee, Skill Development Committee, Corporate Committee, and 45+ campus chapter leads powering InteractUp.",
};

export default function PeoplePage() {
  return (
    <>
      <PageHeader
        kicker="Leadership, Mentors & Committees"
        title="The people &amp; committees"
        serifAccent="driving the ecosystem."
        description="InteractUp is a student-led, mentor-guided national and global community governed by dedicated National Committees and 45+ campus chapter teams."
        variant="dark"
      />

      <section className="bg-ivory text-navy border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PEOPLE_AND_COMMITTEES.map((person) => (
              <article
                key={person.id}
                className="rounded-2xl bg-white border border-navy/10 p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-navy text-lime text-[11px] font-bold uppercase tracking-[0.1em]">
                      {person.group}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy">
                      {person.name}
                    </h2>
                    <div className="text-xs font-semibold text-blue uppercase tracking-[0.1em] mt-1">
                      {person.role}
                    </div>
                  </div>
                  <p className="text-sm text-navy/75 leading-relaxed">
                    {person.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/10 space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-navy/55">
                    Key Initiatives
                  </div>
                  <ul className="space-y-1.5">
                    {person.initiatives.map((init) => (
                      <li
                        key={init}
                        className="flex items-center gap-2 text-xs font-medium text-navy/85"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-blue shrink-0"
                          aria-hidden="true"
                        />
                        <span>{init}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold">
              Want to lead on your campus or mentor a circle?
            </h2>
            <p className="text-ivory/75">
              Apply to join a Campus Chapter team, facilitate a Connect Circle,
              or collaborate with our National Committees.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
            >
              <span>Join InteractUp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-navy-border text-ivory font-display font-medium text-sm hover:border-ivory/50 transition-colors"
            >
              <span>Partner With Committees</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
