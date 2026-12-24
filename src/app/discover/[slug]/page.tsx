import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Clock, Sparkles } from "lucide-react";
import { ECOSYSTEMS, OPPORTUNITIES } from "@/data/interactup";
import { OpportunityApplyClient } from "@/components/OpportunityApplyClient";

export async function generateStaticParams() {
  return OPPORTUNITIES.map((opp) => ({ slug: opp.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/discover/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const opp = OPPORTUNITIES.find((o) => o.slug === slug);
  if (!opp) return { title: "Opportunity Not Found" };
  return {
    title: opp.title,
    description: opp.summary,
  };
}

export default async function OpportunityDetailPage({
  params,
}: PageProps<"/discover/[slug]">) {
  const { slug } = await params;
  const opp = OPPORTUNITIES.find((o) => o.slug === slug);

  if (!opp) {
    notFound();
  }

  const parentEco = ECOSYSTEMS.find((e) => e.slug === opp.ecosystemSlug);

  return (
    <>
      <section className="bg-navy text-ivory border-b border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory/70 hover:text-lime transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Opportunity Directory</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold uppercase tracking-[0.12em]">
                {opp.track}
              </span>
              <span className="px-3 py-1 rounded-full bg-navy-light border border-navy-border text-xs font-semibold text-ivory/85">
                {opp.cost}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {opp.title}
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              {opp.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm text-ivory/80">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-coral" aria-hidden="true" />
              {opp.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-lime" aria-hidden="true" />
              {opp.commitment} ({opp.format})
            </span>
          </div>
        </div>
      </section>

      <section className="bg-ivory text-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold">
                  Key Deliverables &amp; Outcomes
                </h2>
                <ul className="space-y-3">
                  {opp.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-white border border-navy/10 p-5 flex items-start gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-base text-navy/85 font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold">
                  Who Should Apply
                </h2>
                <ul className="space-y-3">
                  {opp.eligibility.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-white border border-navy/10 p-5 flex items-start gap-3"
                    >
                      <Sparkles
                        className="w-5 h-5 text-coral shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-base text-navy/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy text-ivory p-7 space-y-5">
                <h3 className="font-display text-2xl font-bold">
                  Join this Cohort
                </h3>
                <p className="text-sm text-ivory/75 leading-relaxed">
                  Applications and cohort registrations are open across our
                  pan-India and global community.
                </p>
                <OpportunityApplyClient title={opp.title} />
              </div>

              {parentEco && (
                <div className="rounded-2xl bg-white border border-navy/10 p-6 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-blue">
                    Powered by Ecosystem
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy">
                    {parentEco.name}
                  </h3>
                  <p className="text-sm text-navy/75 leading-relaxed">
                    {parentEco.summary}
                  </p>
                  <Link
                    href={`/ecosystem/${parentEco.slug}`}
                    className="inline-block text-sm font-semibold text-blue hover:underline pt-1"
                  >
                    Explore {parentEco.name} →
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
