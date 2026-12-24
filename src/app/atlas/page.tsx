import type { Metadata } from "next";
import { AtlasClient } from "@/components/AtlasClient";

export const metadata: Metadata = {
  title: "Our World",
  description:
    "Explore InteractUp's connected youth ecosystem across 6,000+ community members, 45+ campus chapters and cities across India, and online global cohorts.",
};

export default function AtlasPage() {
  return <AtlasClient />;
}
