import type { Metadata } from "next";
import { PreviewDirectionsClient } from "@/components/PreviewDirectionsClient";

export const metadata: Metadata = {
  title: "Design Directions Preview (A / B / C)",
  description:
    "Compare three homepage visual directions—Premium Editorial (A), Interactive Youth Ecosystem (B), and Global Innovation Platform (C)—across desktop and mobile.",
};

export default function PreviewDirectionsPage() {
  return <PreviewDirectionsClient />;
}
