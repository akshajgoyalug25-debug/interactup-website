import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About & Mission",
  description:
    "More than a community. A movement. Discover the story, purpose, 6,000+ members, 45+ campus chapters, and 13 ecosystems behind InteractUp.",
};

export default function AboutPage() {
  return <AboutClient />;
}
