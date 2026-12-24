import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, Users } from "lucide-react";
import { ECOSYSTEMS, OPPORTUNITIES } from "@/data/interactup";

export async function generateStaticParams() {
  return ECOSYSTEMS.map((eco) => ({ slug: eco.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/ecosystem/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const eco = ECOSYSTEMS.find((e) => e.slug === slug);
  if (!eco) return { title: "Ecosystem Not Found" };
  return {
    title: eco.name,
    description: eco.summary,
  };
}

export default async function EcosystemDetailPage({
  params,
}: PageProps<"/ecosystem/[slug]">) {
  const { slug } = await params;
  const eco = ECOSYSTEMS.find((e) => e.slug === slug);

  if (!eco) {
    notFound();
  }

  const relatedOpportunities = OPPORTUNITIES.filter(
    (o) => o.ecosystemSlug === eco.slug
  );
  const siblingEcosystems = ECOSYSTEMS.filter(
    (e) => e.category === eco.category && e.slug !== eco.slug
  ).slice(0, 3);

  return (
    <>
      {/* Header (Dark) */}
      <section className="bg-navy text-ivory border-b border-navy-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory/70 hover:text-lime transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all 13 ecosystems</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold uppercase tracking-[0.12em]">
                {eco.categoryLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-navy-light border border-navy-border text-xs font-semibold text-ivory/85">
                {eco.access}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {eco.name}
            </h1>
            <p className="text-lg text-ivory/80 leading-relaxed">
              {eco.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm text-ivory/80">
            <div className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-lime" aria-hidden="true" />
              <span>{eco.cadence}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-coral" aria-hidden="true" />
              <span>For: {eco.audience.join(", ")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Opportunities (Light) */}
      <section className="bg-ivory text-navy border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                What you do inside {eco.name}
              </h2>
              <div className="space-y-3">
                {eco.highlights.map((item) => (
                  <div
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
                  </div>
                ))}
              </div>

              {relatedOpportunities.length > 0 && (
                <div className="pt-6 space-y-4">
                  <h3 className="font-display text-xl font-bold">
                    Active Opportunities in this Ecosystem
                  </h3>
                  <div className="space-y-3">
                    {relatedOpportunities.map((opp) => (
                      <Link
                        key={opp.slug}
                        href={`/discover/${opp.slug}`}
                        className="block rounded-2xl bg-white border border-navy/10 p-5 hover:border-navy transition-colors"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="text-xs font-semibold text-blue uppercase tracking-[0.1em]">
                              {opp.format} &bull; {opp.cost}
                            </div>
                            <div className="font-display text-lg font-bold text-navy mt-1">
                              {opp.title}
                            </div>
                          </div>
                          <ArrowRight
                            className="w-5 h-5 text-navy shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy text-ivory p-7 space-y-5">
                <h3 className="font-display text-2xl font-bold">
                  Ready to step in?
                </h3>
                <p className="text-sm text-ivory/75 leading-relaxed">
                  Join InteractUp free to access {eco.name}, weekly cohorts,
                  and our 6,000+ member network.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href={`/join?ecosystem=${eco.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
                  >
                    <span>Join {eco.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/speaker-booth"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-navy-border text-ivory font-display font-medium text-sm hover:border-ivory/50 transition-colors"
                  >
                    <span>Try 30-Second Speaker Booth</span>
                  </Link>
                </div>
              </div>

              {siblingEcosystems.length > 0 && (
                <div className="rounded-2xl bg-white border border-navy/10 p-6 space-y-4">
                  <h3 className="font-display text-lg font-bold text-navy">
                    Related Ecosystems
                  </h3>
                  <div className="space-y-2.5">
                    {siblingEcosystems.map((sib) => (
                      <Link
                        key={sib.slug}
                        href={`/ecosystem/${sib.slug}`}
                        className="block p-3.5 rounded-xl bg-ivory hover:bg-ivory-muted transition-colors"
                      >
                        <div className="font-display font-semibold text-sm text-navy">
                          {sib.name}
                        </div>
                        <div className="text-xs text-navy/65 mt-0.5">
                          {sib.kicker}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
