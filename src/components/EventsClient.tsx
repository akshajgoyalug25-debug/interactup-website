"use client";

import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Globe, ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENTS, OFFICIAL_LINKS, type InteractUpEvent } from "@/data/interactup";
import { ModalDialog } from "@/components/ModalDialog";

const FORMAT_FILTERS: ("All" | InteractUpEvent["format"])[] = [
  "All",
  "Debate & Speaking",
  "Fluency Cohort",
  "Workshop & Arena",
  "Global Meet",
];

export function EventsClient() {
  const [format, setFormat] = useState<"All" | InteractUpEvent["format"]>("All");
  const [selectedEvent, setSelectedEvent] = useState<InteractUpEvent | null>(null);
  const [rsvpSent, setRsvpSent] = useState(false);
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpError, setRsvpError] = useState("");

  const filtered = useMemo(() => {
    return format === "All"
      ? EVENTS
      : EVENTS.filter((e) => e.format === format);
  }, [format]);

  const openDetail = (ev: InteractUpEvent) => {
    setSelectedEvent(ev);
    setRsvpSent(false);
    setRsvpEmail("");
    setRsvpError("");
  };

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rsvpEmail)) {
      setRsvpError("Please enter a valid email address.");
      return;
    }
    setRsvpError("");
    setRsvpSent(true);
  };

  return (
    <section className="bg-ivory text-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        {/* Format Filter Pills */}
        <div
          className="flex flex-wrap gap-2 pb-6 border-b border-navy/10"
          role="group"
          aria-label="Filter events by format"
        >
          {FORMAT_FILTERS.map((f) => {
            const active = format === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                aria-pressed={active}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-navy text-lime"
                    : "bg-ivory-muted text-navy/80 hover:bg-navy/10"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ev) => {
            const badgeClass =
              ev.accent === "lime"
                ? "bg-lime text-navy"
                : ev.accent === "blue"
                ? "bg-blue text-ivory"
                : "bg-coral text-navy";
            return (
              <article
                key={ev.id}
                className="rounded-2xl bg-white border border-navy/10 p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.1em] ${badgeClass}`}
                    >
                      {ev.format}
                    </span>
                    <span className="text-xs font-semibold text-navy/60">
                      {ev.mode}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-navy">
                    {ev.title}
                  </h2>

                  <p className="text-sm text-navy/75 leading-relaxed">
                    {ev.summary}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-medium text-navy/65 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue" aria-hidden="true" />
                      {ev.cadence}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-coral" aria-hidden="true" />
                      {ev.audience}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openDetail(ev)}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy text-lime font-display font-semibold text-sm hover:bg-navy-light transition-colors"
                >
                  <span>View Format &amp; RSVP</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Event Detail & RSVP Modal */}
      <ModalDialog
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title ?? "Event Details"}
        subtitle={
          selectedEvent
            ? `${selectedEvent.format} • ${selectedEvent.cadence} • ${selectedEvent.mode}`
            : undefined
        }
      >
        {selectedEvent && (
          <div className="space-y-6">
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
              {selectedEvent.summary}
            </p>

            <div className="space-y-2.5">
              <div className="text-xs uppercase tracking-[0.14em] text-ivory/55 font-semibold">
                What Happens in This Arena
              </div>
              <ul className="space-y-2">
                {selectedEvent.whatHappens.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ivory/85"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-lime shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {rsvpSent ? (
              <div
                className="p-4 rounded-xl bg-navy-light border border-lime/40 space-y-3"
                role="status"
                aria-live="polite"
              >
                <div className="inline-flex items-center gap-2 text-lime font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>RSVP Draft Prepared (Local Demo)</span>
                </div>
                <p className="text-xs text-ivory/80 leading-relaxed">
                  No backend server is connected yet. To join{" "}
                  <strong className="text-ivory">{selectedEvent.title}</strong>,
                  confirm directly in InteractUp&apos;s official WhatsApp
                  community or direct desk.
                </p>
                <a
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-lime text-navy text-xs font-bold"
                >
                  <span>Join Official WhatsApp Community</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleRsvp}
                noValidate
                className="pt-4 border-t border-navy-border space-y-3"
              >
                <label
                  htmlFor="event-rsvp-email"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-ivory/75"
                >
                  Reserve Your Free Seat (Email)
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="event-rsvp-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={rsvpEmail}
                    onChange={(e) => {
                      setRsvpEmail(e.target.value);
                      if (rsvpError) setRsvpError("");
                    }}
                    placeholder="you@example.com"
                    className="flex-1 min-h-[48px] px-3.5 py-2.5 rounded-xl bg-navy-light border border-navy-border text-sm text-ivory"
                  />
                  <button
                    type="submit"
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors shrink-0"
                  >
                    RSVP Free
                  </button>
                </div>
                {rsvpError && (
                  <p className="text-xs text-coral">{rsvpError}</p>
                )}
              </form>
            )}
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
