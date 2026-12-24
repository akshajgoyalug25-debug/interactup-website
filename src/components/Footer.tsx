"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { OFFICIAL_LINKS } from "@/data/interactup";

const FOOTER_GALLERY = [
  {
    src: "/images/interactup-stage.jpg",
    alt: "Illustrative visual of student speaking showcase",
  },
  {
    src: "/images/interactup-community-wide.jpg",
    alt: "Illustrative visual of campus collaboration",
  },
  {
    src: "/images/interactup-projects.jpg",
    alt: "Illustrative visual of student live project execution",
  },
  {
    src: "/images/interactup-speaker-closeup.jpg",
    alt: "Illustrative visual of young speaker at InteractUp",
  },
];

export function Footer() {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setGalleryIdx((prev) => (prev + 1) % FOOTER_GALLERY.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-[#323232]">
      <div className="mx-auto max-w-[1440px] px-5">
        {/* LAYER 1 — Functional Footer Content */}
        <div className="pt-16 pb-14 border-b border-[#323232] grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-5 items-start">
          {/* Col 1: Contact & Socials */}
          <div className="space-y-3">
            <div className="text-xs text-white/60">Contact</div>
            <ul className="space-y-2 text-[15px] tracking-[-0.02em]">
              <li>
                <a
                  href={OFFICIAL_LINKS.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-60 transition-opacity"
                >
                  Official WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-60 transition-opacity"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-60 transition-opacity"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Cols 2-3: Navigation */}
          <div className="space-y-3 lg:col-span-2">
            <div className="text-xs text-white/60">Navigation</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px] tracking-[-0.02em]">
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/ecosystem"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    Ecosystem
                  </Link>
                </li>
                <li>
                  <Link
                    href="/discover"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    Opportunities
                  </Link>
                </li>
                <li>
                  <Link
                    href="/people"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    People
                  </Link>
                </li>
              </ul>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/campus"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    Campus
                  </Link>
                </li>
                <li>
                  <Link
                    href="/atlas"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    Our World
                  </Link>
                </li>
                <li>
                  <Link
                    href="/speaker-booth"
                    className="text-white hover:opacity-60 transition-opacity whitespace-nowrap"
                  >
                    Speaker Booth
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: Intentional Negative Space on Desktop */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Col 5: Community Note + Join InteractUp CTA */}
          <div className="col-span-2 lg:col-span-1 space-y-5">
            <p className="text-[15px] leading-[1.35] text-white/60">
              A 100% free global public speaking, debate, leadership, and
              live-execution ecosystem connecting 6,000+ members across 45+
              campuses.
            </p>
            <Link
              href="/join"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#0a0a0a] border border-white px-5 py-2.5 text-[14px] leading-none font-medium tracking-[-0.02em] hover:bg-transparent hover:text-white transition-colors"
            >
              Join InteractUp
            </Link>
          </div>
        </div>

        {/* LAYER 2 — Oversized INTERACTUP Wordmark + Cycling Preview Box */}
        <div className="py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-5 gap-6 items-end overflow-hidden">
          <div
            aria-label="INTERACTUP"
            className="lg:col-span-4 font-display font-medium text-[clamp(2.9rem,12.2vw,11.25rem)] leading-[0.98] tracking-[-0.045em] text-[#e3e3e3] select-none uppercase"
          >
            INTERACTUP
          </div>

          {/* Cycling monochrome thumbnail gallery (SIRNIK footer_bottom-img-wrapper) */}
          <div className="hidden lg:flex lg:col-span-1 justify-end pb-2">
            <div className="relative w-[200px] h-[144px] overflow-hidden border border-[#323232] bg-[#141414]">
              {FOOTER_GALLERY.map((item, i) => (
                <Image
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="200px"
                  className={`object-cover grayscale contrast-[1.08] transition-opacity duration-500 ${
                    i === galleryIdx ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* LAYER 3 — Bottom Legal Strip */}
        <div className="border-t border-[#323232] py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-white/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/about" className="hover:text-white transition-colors">
              About InteractUp
            </Link>
            <Link href="/partners" className="hover:text-white transition-colors">
              Partnerships
            </Link>
            <Link href="/join" className="hover:text-white transition-colors">
              Join Community
            </Link>
          </div>
          <div className="text-xs text-white/60">
            &copy;2026 InteractUp. Factual reference: interactup.in
          </div>
        </div>
      </div>
    </footer>
  );
}
