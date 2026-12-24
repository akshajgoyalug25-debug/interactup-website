import type { Metadata } from "next";
import { CreativePreviewClient } from "@/components/creative/CreativePreviewClient";

export const metadata: Metadata = {
  title: "Creative Redesign Concepts (A / B / C)",
  description:
    "Compare three experimental homepage concepts—Immersive Editorial (A), Experimental Youth Movement (B), and Cinematic Global Innovation Platform (C).",
};

export default function CreativePreviewPage() {
  return <CreativePreviewClient />;
}
