import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EventsClient } from "@/components/EventsClient";

export const metadata: Metadata = {
  title: "Events & Performance Arenas",
  description:
    "Explore InteractUp's live public speaking arenas, Turncoat debates, JAM rounds, Mock Press, AdMack, Business Pitch, Fluency Batches, and Global Meets.",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        kicker="Weekly & Monthly Formats"
        title="Live Arenas &"
        serifAccent="Global Meets."
        description="Filter by format to explore Turncoat debates, Extempore battles, Certified Fluency Batches, AdMack, Business Pitch, and InteractUp International Monthly Meets."
        variant="dark"
      />
      <EventsClient />
    </>
  );
}
