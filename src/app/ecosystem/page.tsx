import type { Metadata } from "next";
import { EcosystemExplorerClient } from "@/components/EcosystemExplorerClient";

export const metadata: Metadata = {
  title: "13 Ecosystems Explorer",
  description:
    "One community. Thirteen ecosystems. Explore all 13 specialized InteractUp ecosystems spanning Soft Skills & Stage, Hard Skills & Careers, Execution & Startups, and Wellness & Global.",
};

export default function EcosystemPage() {
  return <EcosystemExplorerClient />;
}
