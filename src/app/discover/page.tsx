import type { Metadata } from "next";
import { Suspense } from "react";
import { DiscoverClient } from "@/components/DiscoverClient";

export const metadata: Metadata = {
  title: "Opportunities Without Limits",
  description:
    "Your next opportunity starts here. Discover Pan-India Live Projects, Campus Leadership, Speaking & Communication, Competitions, Networking, Startups, and International Exposure with InteractUp.",
};

export default function DiscoverPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#0a0a0a] py-32 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#818181]">
          Loading opportunities...
        </div>
      }
    >
      <DiscoverClient />
    </Suspense>
  );
}
