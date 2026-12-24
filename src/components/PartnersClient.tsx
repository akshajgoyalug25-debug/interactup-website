"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Building2, Briefcase, GraduationCap, Compass, ArrowUpRight } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/interactup";

type PartnerType = "college" | "live-project" | "brand" | "immersion";

const PARTNER_TYPES: {
  id: PartnerType;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "college",
    label: "Official College Chapter",
    desc: "Campus competitions, R&D, live projects, internships & international delegations.",
    icon: GraduationCap,
  },
  {
    id: "live-project",
    label: "Pan-India Live Projects & Audits",
    desc: "Mystery audits, fixed asset audits, stock audits & primary youth research across 45+ cities.",
    icon: Briefcase,
  },
  {
    id: "brand",
    label: "Corporate Collaborations & Competitions",
    desc: "Managed national case leagues, brand outreach & campus activation drives.",
    icon: Building2,
  },
  {
    id: "immersion",
    label: "University Immersion (New Delhi)",
    desc: "Customizable multi-day experiential bootcamps with market sprints & behavioral observation.",
    icon: Compass,
  },
];

export function PartnersClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") ?? "college";
  const validInitial = PARTNER_TYPES.some((t) => t.id === initialType)
    ? (initialType as PartnerType)
    : "college";

  const [partnerType, setPartnerType] = useState<PartnerType>(validInitial);
  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (field: string, value: string) => {
    if (field === "orgName" && !value.trim()) {
      return "Please enter your college, university, or company name.";
    }
    if (field === "contactName" && !value.trim()) {
      return "Please enter a contact person's name.";
    }
    if (
      field === "email" &&
      (!value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    ) {
      return "Please enter a valid work or institutional email.";
    }
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const e1 = validateField("orgName", orgName);
    const e2 = validateField("contactName", contactName);
    const e3 = validateField("email", email);
    if (e1) nextErrors.orgName = e1;
    if (e2) nextErrors.contactName = e2;
    if (e3) nextErrors.email = e3;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <section className="bg-ivory text-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Partnership Tracks */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Select Partnership Track
            </h2>
            <div className="space-y-3">
              {PARTNER_TYPES.map((pt) => {
                const Icon = pt.icon;
                const active = partnerType === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setPartnerType(pt.id)}
                    aria-pressed={active}
                    className={`w-full text-left p-5 rounded-2xl border transition-colors flex items-start gap-4 ${
                      active
                        ? "bg-navy text-ivory border-navy"
                        : "bg-white text-navy border-navy/10 hover:border-navy/30"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        active ? "text-lime" : "text-blue"
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-display font-bold text-base">
                        {pt.label}
                      </div>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          active ? "text-ivory/75" : "text-navy/70"
                        }`}
                      >
                        {pt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-navy/10 p-7 sm:p-10">
              {submitted ? (
                <div className="space-y-5 py-6" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold uppercase tracking-[0.12em]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Enquiry Draft Ready (Local Demo)</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold text-navy">
                    Next step, {contactName}.
                  </h3>
                  <p className="text-base text-navy/75 leading-relaxed">
                    This preview does not persist form submissions to a backend
                    server. Your{" "}
                    <strong>
                      {PARTNER_TYPES.find((p) => p.id === partnerType)?.label}
                    </strong>{" "}
                    brief for <strong>{orgName}</strong> is ready to send
                    directly to InteractUp&apos;s official WhatsApp partnership
                    desk.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                        `Hi InteractUp team, we are from ${orgName} (${contactName}, ${email}${city ? `, ${city}` : ""}) and want to explore: ${PARTNER_TYPES.find((p) => p.id === partnerType)?.label}. ${details}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy text-lime font-display font-semibold text-sm"
                    >
                      <span>Send Brief via Official WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-xl border border-navy/20 text-navy font-display font-semibold text-sm"
                    >
                      Edit Draft
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-navy/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
                      Selected Track:{" "}
                      {PARTNER_TYPES.find((p) => p.id === partnerType)?.label}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy mt-1">
                      Partnership Enquiry Form
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partner-org"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy/75 mb-1.5"
                      >
                        Organization / University Name *
                      </label>
                      <input
                        id="partner-org"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        required
                        value={orgName}
                        onChange={(e) => {
                          setOrgName(e.target.value);
                          if (errors.orgName) {
                            setErrors((p) => ({ ...p, orgName: "" }));
                          }
                        }}
                        onBlur={() => {
                          const msg = validateField("orgName", orgName);
                          if (msg) setErrors((p) => ({ ...p, orgName: msg }));
                        }}
                        aria-invalid={Boolean(errors.orgName)}
                        aria-describedby={
                          errors.orgName ? "partner-org-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/20 text-sm text-navy"
                        placeholder="e.g. Delhi Technological University"
                      />
                      {errors.orgName && (
                        <p
                          id="partner-org-err"
                          className="text-xs text-coral font-medium mt-1"
                        >
                          {errors.orgName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="partner-contact"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy/75 mb-1.5"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="partner-contact"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value);
                          if (errors.contactName) {
                            setErrors((p) => ({ ...p, contactName: "" }));
                          }
                        }}
                        onBlur={() => {
                          const msg = validateField("contactName", contactName);
                          if (msg) {
                            setErrors((p) => ({ ...p, contactName: msg }));
                          }
                        }}
                        aria-invalid={Boolean(errors.contactName)}
                        aria-describedby={
                          errors.contactName ? "partner-contact-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/20 text-sm text-navy"
                        placeholder="Dean / Placement Head / Brand Lead"
                      />
                      {errors.contactName && (
                        <p
                          id="partner-contact-err"
                          className="text-xs text-coral font-medium mt-1"
                        >
                          {errors.contactName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partner-email"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy/75 mb-1.5"
                      >
                        Institutional / Work Email *
                      </label>
                      <input
                        id="partner-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((p) => ({ ...p, email: "" }));
                          }
                        }}
                        onBlur={() => {
                          const msg = validateField("email", email);
                          if (msg) setErrors((p) => ({ ...p, email: msg }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "partner-email-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/20 text-sm text-navy"
                        placeholder="name@institution.edu"
                      />
                      {errors.email && (
                        <p
                          id="partner-email-err"
                          className="text-xs text-coral font-medium mt-1"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="partner-city"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy/75 mb-1.5"
                      >
                        City / Region
                      </label>
                      <input
                        id="partner-city"
                        name="city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/20 text-sm text-navy"
                        placeholder="e.g. New Delhi, Mumbai, Pan-India"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-details"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy/75 mb-1.5"
                    >
                      Collaboration Scope &amp; Goals
                    </label>
                    <textarea
                      id="partner-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/20 text-sm text-navy"
                      placeholder="Share expected student cohort size, audit cities, competition timeline, or immersion dates..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-navy text-lime font-display font-semibold text-base hover:bg-navy-light transition-colors"
                  >
                    Submit Partnership Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
