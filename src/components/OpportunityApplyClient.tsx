"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import { ModalDialog } from "@/components/ModalDialog";
import { OFFICIAL_LINKS } from "@/data/interactup";

export function OpportunityApplyClient({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validate = () => {
    const next: { name?: string; email?: string } = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOpen(true);
        }}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
      >
        <span>Apply / Register Now</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <ModalDialog
        open={open}
        onClose={() => setOpen(false)}
        title={`Apply: ${title}`}
        subtitle="100% free community track. Complete your cohort registration below."
      >
        {submitted ? (
          <div className="space-y-4 py-2" role="status" aria-live="polite">
            <div className="inline-flex items-center gap-2 text-lime font-semibold">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Application Draft Ready (Local Demo)</span>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed">
              This preview does not store form data on a backend server. To
              actually register for <strong className="text-ivory">{title}</strong>,
              send your prepared details directly via InteractUp&apos;s official
              WhatsApp channel.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                  `Hi InteractUp team, my name is ${name} (${email}${org ? `, ${org}` : ""}). I'd like to apply for: ${title}. ${note}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lime text-navy font-semibold text-sm"
              >
                <span>Send via Official WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-navy-border text-ivory/80 font-semibold text-sm"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="apply-name"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ivory/75 mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="apply-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                onBlur={() => {
                  if (!name.trim()) {
                    setErrors((p) => ({ ...p, name: "Please enter your full name." }));
                  }
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "apply-name-err" : undefined}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-navy-light border border-navy-border text-sm text-ivory"
                placeholder="Aarav Sharma"
              />
              {errors.name && (
                <p id="apply-name-err" className="text-xs text-coral mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="apply-email"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ivory/75 mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="apply-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                onBlur={() => {
                  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    setErrors((p) => ({
                      ...p,
                      email: "Please enter a valid email address.",
                    }));
                  }
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "apply-email-err" : undefined}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-navy-light border border-navy-border text-sm text-ivory"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="apply-email-err" className="text-xs text-coral mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="apply-org"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ivory/75 mb-1.5"
              >
                College / Organization &amp; City
              </label>
              <input
                id="apply-org"
                name="organization"
                type="text"
                autoComplete="organization"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-navy-light border border-navy-border text-sm text-ivory"
                placeholder="e.g. Delhi University / Bengaluru"
              />
            </div>

            <div>
              <label
                htmlFor="apply-note"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ivory/75 mb-1.5"
              >
                What do you hope to build or learn?
              </label>
              <textarea
                id="apply-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-light border border-navy-border text-sm text-ivory"
                placeholder="Share your interest or background..."
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
            >
              Submit Registration
            </button>
          </form>
        )}
      </ModalDialog>
    </>
  );
}
