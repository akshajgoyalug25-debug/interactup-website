"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Menu } from "lucide-react";

const COL_A_LINKS = [
  { href: "/atlas", label: "Our World" },
  { href: "/ecosystem", label: "Ecosystem" },
  { href: "/opportunities", label: "Opportunities", actualHref: "/discover" },
];

const COL_B_LINKS = [
  { href: "/campus", label: "Campus" },
  { href: "/about", label: "About" },
  { href: "/speaker-booth", label: "Speaker Booth" },
];

const MOBILE_LINKS = [
  { href: "/atlas", label: "Our World" },
  { href: "/ecosystem", label: "Ecosystem" },
  { href: "/discover", label: "Opportunities" },
  { href: "/campus", label: "Campus" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Live Projects" },
  { href: "/events", label: "Events" },
  { href: "/people", label: "People" },
  { href: "/speaker-booth", label: "Speaker Booth" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="w-full bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-4">
          {/* Desktop 5-Column SIRNIK Header */}
          <div className="hidden lg:grid grid-cols-5 gap-5 items-start">
            {/* Cols 1-2: Wordmark */}
            <div className="col-span-2">
              <Link
                href="/"
                className="inline-block font-display text-xl font-semibold tracking-[-0.03em] text-white hover:opacity-75 transition-opacity"
              >
                INTERACTUP
              </Link>
            </div>

            {/* Cols 3-4: 2-Column Vertical Navigation Stacks */}
            <nav
              aria-label="Primary"
              className="col-span-2 grid grid-cols-2 gap-5 pt-1"
            >
              <ul className="space-y-3">
                {COL_A_LINKS.map((item) => {
                  const target = item.actualHref ?? item.href;
                  const active =
                    pathname === target || pathname.startsWith(`${target}/`);
                  return (
                    <li key={target}>
                      <Link
                        href={target}
                        className={`group relative block h-[18px] overflow-hidden text-[15px] leading-[18px] tracking-[-0.03em] font-medium ${
                          active ? "text-white" : "text-white/80 hover:text-white"
                        }`}
                      >
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                        >
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <ul className="space-y-3">
                {COL_B_LINKS.map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`group relative block h-[18px] overflow-hidden text-[15px] leading-[18px] tracking-[-0.03em] font-medium ${
                          active ? "text-white" : "text-white/80 hover:text-white"
                        }`}
                      >
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                        >
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Col 5: Right-Aligned White Pill CTA with Dual-Line Roll */}
            <div className="col-span-1 flex justify-end pt-0.5">
              <Link
                href="/join"
                className="group inline-flex items-center justify-center rounded-full bg-white text-[#0a0a0a] border border-white px-4 py-2 text-[15px] leading-[18px] font-medium tracking-[-0.02em] hover:bg-transparent hover:text-white transition-colors"
              >
                <span className="relative block h-[18px] overflow-hidden">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    Join InteractUp
                  </span>
                  <span
                    aria-hidden="true"
                    className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                  >
                    Join InteractUp
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile Header */}
          <div className="flex lg:hidden items-center justify-between gap-4">
            <Link
              href="/"
              className="font-display text-lg font-semibold tracking-[-0.03em] text-white"
            >
              INTERACTUP
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/join"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#0a0a0a] px-4 py-2 text-sm font-medium tracking-[-0.02em]"
              >
                Join
              </Link>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() =>
                  setOpenPath((prev) => (prev === pathname ? null : pathname))
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-menu-overlay"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] text-white"
              >
                {menuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#0a0a0a] text-white px-5 pt-5 pb-10 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpenPath(null)}
              className="font-display text-lg font-semibold tracking-[-0.03em]"
            >
              INTERACTUP
            </Link>
            <button
              type="button"
              onClick={() => setOpenPath(null)}
              aria-label="Close menu"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] text-white"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Links" className="my-10 space-y-5">
            {MOBILE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenPath(null)}
                className="block text-[40px] font-medium leading-[0.9] tracking-[-0.03em] text-white hover:text-white/60 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-1.5 border-t border-[#323232] pt-5">
            <div className="text-sm text-[#818181]">Get in Touch</div>
            <Link
              href="/partners"
              onClick={() => setOpenPath(null)}
              className="block text-sm text-white"
            >
              Partner &amp; Chapter Enquiries &rarr;
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
