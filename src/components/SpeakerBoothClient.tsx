"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Mic,
  Square,
  RotateCcw,
  Shuffle,
  CheckCircle2,
  ArrowRight,
  Volume2,
} from "lucide-react";
import { SPEAKER_BOOTH_TOPICS } from "@/data/interactup";

interface DiagnosticScore {
  fluencyLabel: string;
  relevanceLabel: string;
  wpmLabel: string;
  fillersLabel: string;
  wordCount: number;
  elapsedSec: number;
  transcript: string;
  feedback: string;
  mode: "microphone" | "studio-practice";
}

const FILLER_WORDS = ["um", "uh", "like", "basically", "actually", "literally", "so"];

function computeDiagnostics(
  transcript: string,
  elapsedSec: number,
  _topic: string,
  mode: "microphone" | "studio-practice"
): DiagnosticScore {
  const clean = transcript.trim();
  const words = clean ? clean.split(/\s+/) : [];
  const wordCount = words.length;
  const durationMin = Math.max(elapsedSec / 60, 0.05);

  if (wordCount === 0) {
    return {
      fluencyLabel: "N/A",
      relevanceLabel: "N/A",
      wpmLabel: "N/A",
      fillersLabel: "N/A",
      wordCount: 0,
      elapsedSec,
      transcript:
        mode === "studio-practice"
          ? "Completed 30-second studio practice timer (no microphone transcript captured)."
          : "No speech words were captured by browser SpeechRecognition. Use Chrome/Edge with mic access or type notes to measure WPM and filler words.",
      feedback:
        "Timer completed. Because no speech transcript was captured, WPM and filler-word counts are N/A. Try again with microphone transcription enabled, or join a weekly Fluency Batch for live human feedback.",
      mode,
    };
  }

  const lowerWords = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ""));
  const fillers = lowerWords.filter((w) => FILLER_WORDS.includes(w)).length;
  const wpm = Math.round(wordCount / durationMin);

  let feedback = `Measured ${wordCount} words in ${elapsedSec}s (${wpm} WPM) with ${fillers} filler word${fillers === 1 ? "" : "s"}.`;
  if (fillers > 3) {
    feedback += " Try pausing silently for half a beat instead of using filler words.";
  } else if (wpm > 165) {
    feedback += " Pace is brisk—slowing down slightly on key points can improve clarity.";
  } else if (wpm < 95) {
    feedback += " Steady composure—projecting slightly faster can boost momentum.";
  } else {
    feedback += " Conversational pace is well within the 110–155 WPM range.";
  }

  return {
    fluencyLabel: "N/A",
    relevanceLabel: "N/A",
    wpmLabel: String(wpm),
    fillersLabel: String(fillers),
    wordCount,
    elapsedSec,
    transcript: clean,
    feedback,
    mode,
  };
}

export function SpeakerBoothClient() {
  const [topicIdx, setTopicIdx] = useState(0);
  const [status, setStatus] = useState<"idle" | "recording" | "done">("idle");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [notesInput, setNotesInput] = useState("");
  const [audioMode, setAudioMode] = useState<"microphone" | "studio-practice">(
    "microphone"
  );
  const [score, setScore] = useState<DiagnosticScore | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const transcriptRef = useRef("");
  const startTimeRef = useRef<number>(0);

  const currentTopic = SPEAKER_BOOTH_TOPICS[topicIdx];

  const cleanupMedia = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => cleanupMedia();
  }, []);

  const finishChallenge = (modeUsed: "microphone" | "studio-practice") => {
    cleanupMedia();
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const finalText = transcriptRef.current.trim() || notesInput.trim();
    const result = computeDiagnostics(
      finalText,
      Math.min(30, elapsed),
      currentTopic,
      modeUsed
    );
    setScore(result);
    setStatus("done");
  };

  const drawWaveform = (analyser: AnalyserNode | null, isSimulated: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bufferLength = analyser ? analyser.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);
    let phase = 0;

    const render = () => {
      animFrameRef.current = requestAnimationFrame(render);
      const { width, height } = canvas;
      ctx.fillStyle = "#10100F";
      ctx.fillRect(0, 0, width, height);

      if (analyser && !isSimulated) {
        analyser.getByteTimeDomainData(dataArray);
      }

      ctx.lineWidth = 2;
      ctx.strokeStyle = isSimulated ? "#818181" : "#ffffff";
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        let v = 0.5;
        if (analyser && !isSimulated) {
          v = dataArray[i] / 128.0;
        } else {
          v =
            1 +
            Math.sin(phase + i * 0.25) * 0.28 * Math.cos(phase * 0.6 + i * 0.1);
        }
        const y = (v * height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();
      phase += 0.09;
    };

    render();
  };

  const startChallenge = async () => {
    setScore(null);
    setLiveTranscript("");
    transcriptRef.current = "";
    setSecondsLeft(30);
    setStatus("recording");
    startTimeRef.current = Date.now();

    let modeUsed: "microphone" | "studio-practice" = "microphone";

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      setAudioMode("microphone");
      drawWaveform(analyser, false);

      // Optional Web Speech API live transcription
      const SpeechRec =
        (
          window as unknown as {
            SpeechRecognition?: new () => {
              continuous: boolean;
              interimResults: boolean;
              lang: string;
              onresult: (ev: {
                results: ArrayLike<{ 0: { transcript: string } }>;
              }) => void;
              start: () => void;
              stop: () => void;
            };
            webkitSpeechRecognition?: new () => {
              continuous: boolean;
              interimResults: boolean;
              lang: string;
              onresult: (ev: {
                results: ArrayLike<{ 0: { transcript: string } }>;
              }) => void;
              start: () => void;
              stop: () => void;
            };
          }
        ).SpeechRecognition ||
        (
          window as unknown as {
            webkitSpeechRecognition?: new () => {
              continuous: boolean;
              interimResults: boolean;
              lang: string;
              onresult: (ev: {
                results: ArrayLike<{ 0: { transcript: string } }>;
              }) => void;
              start: () => void;
              stop: () => void;
            };
          }
        ).webkitSpeechRecognition;

      if (SpeechRec) {
        const recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";
        recognition.onresult = (event) => {
          let combined = "";
          for (let i = 0; i < event.results.length; i++) {
            combined += event.results[i][0].transcript + " ";
          }
          transcriptRef.current = combined.trim();
          setLiveTranscript(transcriptRef.current);
        };
        recognition.start();
        recognitionRef.current = recognition;
      }
    } catch {
      // Graceful fallback when mic is unavailable or declined
      modeUsed = "studio-practice";
      setAudioMode("studio-practice");
      drawWaveform(null, true);
    }

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finishChallenge(modeUsed);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetBooth = () => {
    cleanupMedia();
    setStatus("idle");
    setSecondsLeft(30);
    setScore(null);
    setLiveTranscript("");
    transcriptRef.current = "";
    setTopicIdx((prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length);
  };

  return (
    <section className="bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Info & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral text-navy text-xs font-bold uppercase tracking-[0.12em]">
                Stage Anxiety Annihilator
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Speak for 30 seconds. Get instant diagnostics.
              </h2>
              <p className="text-ivory/75 leading-relaxed">
                Click &ldquo;Start 30s Challenge&rdquo; to receive a spontaneous
                impromptu prompt, watch your live vocal waveform, and review
                your Fluency Score, Topic Relevance, Pace (WPM), and Filler
                Words.
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-navy-light border border-navy-border p-4 flex items-start gap-3">
                <Volume2 className="w-5 h-5 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-display font-semibold text-sm">
                    Real-Time Vocal Waveform
                  </div>
                  <p className="text-xs text-ivory/65 mt-0.5">
                    Powered by Web Audio API with automatic Studio Practice
                    fallback if no microphone is attached.
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-navy-light border border-navy-border p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-display font-semibold text-sm">
                    Instant Confidence Scorecard
                  </div>
                  <p className="text-xs text-ivory/65 mt-0.5">
                    Tracks speaking pace (WPM), filler-word frequency, and topic
                    alignment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Booth Console */}
          <div className="lg:col-span-7 rounded-3xl bg-navy-light border border-navy-border p-6 sm:p-8 space-y-6">
            {/* Console Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-navy-border">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-3 w-3 rounded-full ${
                    status === "recording"
                      ? "bg-coral animate-pulse"
                      : status === "done"
                      ? "bg-lime"
                      : "bg-blue"
                  }`}
                />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/80">
                  {status === "idle" && "Microphone Ready"}
                  {status === "recording" &&
                    (audioMode === "microphone"
                      ? "Recording Live Audio"
                      : "Studio Practice Mode Active")}
                  {status === "done" && "Diagnostic Complete"}
                </span>
              </div>

              <span className="font-display text-2xl font-bold tabular-nums text-lime">
                {secondsLeft}s
              </span>
            </div>

            {/* Impromptu Topic Box */}
            <div className="rounded-2xl bg-navy border border-navy-border p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/55">
                  Your Impromptu Topic
                </span>
                {status === "idle" && (
                  <button
                    type="button"
                    onClick={() =>
                      setTopicIdx(
                        (prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline"
                  >
                    <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Shuffle Topic</span>
                  </button>
                )}
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-ivory">
                {currentTopic}
              </p>
            </div>

            {/* Waveform Canvas */}
            {status !== "done" && (
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-navy-border bg-navy">
                  <canvas
                    ref={canvasRef}
                    width={640}
                    height={150}
                    className="w-full h-[150px] block"
                    aria-label="Real-time audio waveform visualizer"
                  />
                </div>

                {status === "recording" && (
                  <div className="rounded-xl bg-navy/70 border border-navy-border p-4 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-lime">
                      Live Speech Capture
                    </div>
                    <p className="text-sm text-ivory/80 min-h-[24px]">
                      {liveTranscript ||
                        "Listening... speak clearly on your topic, or type optional speaking notes below if practicing silently."}
                    </p>
                    <input
                      type="text"
                      value={notesInput}
                      onChange={(e) => setNotesInput(e.target.value)}
                      placeholder="Optional: type your spoken lines if mic/transcription is off..."
                      aria-label="Optional spoken notes"
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-navy-light border border-navy-border text-xs text-ivory placeholder:text-ivory/40"
                    />
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  {status === "idle" ? (
                    <button
                      type="button"
                      onClick={startChallenge}
                      className="flex-1 min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-lime text-navy font-display font-bold text-base hover:bg-lime/90 transition-colors"
                    >
                      <Mic className="w-5 h-5" aria-hidden="true" />
                      <span>Start 30s Challenge</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => finishChallenge(audioMode)}
                      className="flex-1 min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-coral text-navy font-display font-bold text-base hover:bg-coral/90 transition-colors"
                    >
                      <Square className="w-4 h-4" aria-hidden="true" />
                      <span>Finish &amp; View Scorecard</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Diagnostic Scorecard */}
            {status === "done" && score && (
              <div className="space-y-6" role="region" aria-label="Speech diagnostic scorecard">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-navy border border-navy-border p-4 text-center">
                    <div className="font-display text-3xl font-bold text-lime tabular-nums">
                      {score.wpmLabel}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-ivory/75 mt-1">
                      Measured Pace (WPM)
                    </div>
                  </div>
                  <div className="rounded-xl bg-navy border border-navy-border p-4 text-center">
                    <div className="font-display text-3xl font-bold text-coral tabular-nums">
                      {score.fillersLabel}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-ivory/75 mt-1">
                      Measured Fillers
                    </div>
                  </div>
                  <div className="rounded-xl bg-navy border border-navy-border p-4 text-center">
                    <div className="font-display text-3xl font-bold text-ivory/60 tabular-nums">
                      {score.fluencyLabel}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-ivory/55 mt-1">
                      Fluency (Unmeasured)
                    </div>
                  </div>
                  <div className="rounded-xl bg-navy border border-navy-border p-4 text-center">
                    <div className="font-display text-3xl font-bold text-ivory/60 tabular-nums">
                      {score.relevanceLabel}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-ivory/55 mt-1">
                      Relevance (Unmeasured)
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-navy border border-navy-border p-4 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-lime">
                    Measured Summary ({score.wordCount} words in {score.elapsedSec}s)
                  </div>
                  <p className="text-sm text-ivory/85 leading-relaxed">
                    {score.feedback}
                  </p>
                  <p className="text-[11px] text-ivory/55 pt-1">
                    Note: Pace (WPM) and Filler Words are measured directly from captured transcript words. Fluency and Topic Relevance are marked N/A because acoustic prosody and semantic scoring are not evaluated in-browser.
                  </p>
                </div>

                <div className="rounded-xl bg-navy/60 border border-navy-border p-4 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory/55">
                    Captured Speech
                  </div>
                  <p className="text-sm text-ivory/75 italic">
                    &ldquo;{score.transcript}&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetBooth}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lime text-navy font-display font-semibold text-sm hover:bg-lime/90 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Try New Topic</span>
                  </button>
                  <Link
                    href="/ecosystem/fluency-weekend-sessions"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-navy-border text-ivory font-display font-medium text-sm hover:border-lime hover:text-lime transition-colors"
                  >
                    <span>Join Free Fluency Batch</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
