import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PartnersClient } from "@/components/PartnersClient";

export const metadata: Metadata = {
  title: "Partner With InteractUp",
  description:
    "Launch an official InteractUp College Chapter, commission Pan-India Live Audits & Market Research, or host a New Delhi University Immersion Program.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        kicker="Institutional & Corporate Partnerships"
        title="Partner with our"
        serifAccent="National Committees."
        description="Collaborate with InteractUp to launch an official College Chapter, execute Pan-India Mystery/Stock/Fixed Asset Audits, run managed competitions, or host a New Delhi Immersion cohort."
        variant="dark"
      />
      <Suspense fallback={<div className="bg-ivory py-20 text-center text-navy/60">Loading partnership form...</div>}>
        <PartnersClient />
      </Suspense>
    </>
  );
}
