import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SpeakerBoothClient } from "@/components/SpeakerBoothClient";

export const metadata: Metadata = {
  title: "30-Second Speaker Booth",
  description:
    "Conquer stage fear with InteractUp's 30-Second Speaker Booth—spontaneous impromptu topics, live vocal waveform, and instant confidence diagnostics.",
};

export default function SpeakerBoothPage() {
  return (
    <>
      <PageHeader
        kicker="100% Free Interactive Diagnostic"
        title="The 30-Second"
        serifAccent="Speaker Booth."
        description="Ditch speech jitters. Start the 30-second challenge, get a spontaneous impromptu topic, and receive an instant diagnostic scorecard."
        variant="light"
      />
      <SpeakerBoothClient />
    </>
  );
}
