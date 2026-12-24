import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinClient } from "@/components/JoinClient";

export const metadata: Metadata = {
  title: "Join InteractUp Free",
  description:
    "There's a place for you here. Find your people, choose your ecosystems, and join InteractUp's 100% free community of 6,000+ members across 45+ campuses.",
};

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#0a0a0a] py-32 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#818181]">
          Loading joining journey...
        </div>
      }
    >
      <JoinClient />
    </Suspense>
  );
}
