import type { Metadata } from "next";
import { CampusClient } from "@/components/CampusClient";

export const metadata: Metadata = {
  title: "Campus Chapters & Immersion",
  description:
    "A movement that starts on campus. Explore InteractUp's 45+ campus chapters across India, cross-disciplinary student network, 7 partner college benefits, and the New Delhi University Immersion Program.",
};

export default function CampusPage() {
  return <CampusClient />;
}
