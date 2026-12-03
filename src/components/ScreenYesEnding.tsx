"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  Coffee,
  Copy,
  Film,
  Footprints,
  PartyPopper,
  Sparkles,
  Utensils,
} from "lucide-react";
import {
  INVESTIGATION_CONFIG,
  type ActivityOption,
} from "@/config/investigation";
import type { PlannedDate } from "@/lib/storage";
import { CelebrationCaseIllustration } from "./Illustrations";
import { soundEngine } from "@/lib/sound";

interface ScreenYesEndingProps {
  plannerOpen: boolean;
  plannedDate: PlannedDate | null;
  onOpenPlanner: () => void;
  onSavePlan: (plan: PlannedDate) => void;
  onEditPlan: () => void;
}

const ACTIVITY_ICONS: Record<ActivityOption, ReactNode> = {
  Coffee: <Coffee className="h-4 w-4" />,
  Dinner: <Utensils className="h-4 w-4" />,
  Movie: <Film className="h-4 w-4" />,
  Walk: <Footprints className="h-4 w-4" />,
  Surprise: <Sparkles className="h-4 w-4" />,
};

const QUICK_TIMES = ["17:00", "19:00", "20:00"];

const CONFETTI_PIECES = [
  { left: "8%", delay: 0, color: "#FF3B1D", rotate: 18 },
  { left: "18%", delay: 0.15, color: "#111111", rotate: -24 },
  { left: "30%", delay: 0.08, color: "#FFD166", rotate: 35 },
  { left: "46%", delay: 0.2, color: "#FF3B1D", rotate: -15 },
  { left: "62%", delay: 0.05, color: "#111111", rotate: 28 },
  { left: "76%", delay: 0.18, color: "#FFD166", rotate: -32 },
  { left: "90%", delay: 0.12, color: "#FF3B1D", rotate: 14 },
];

export function ScreenYesEnding({
  plannerOpen,
  plannedDate,
  onOpenPlanner,
  onSavePlan,
  onEditPlan,
}: ScreenYesEndingProps) {
  const { yesEnding } = INVESTIGATION_CONFIG;

  const [date, setDate] = useState(plannedDate?.date ?? "");
  const [time, setTime] = useState(plannedDate?.time ?? "19:00");
  const [activity, setActivity] = useState<ActivityOption>(
    plannedDate?.activity ?? "Coffee"
  );
  const [note, setNote] = useState(plannedDate?.note ?? "");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError("Pick a day first so this doesn't stay purely theoretical.");
      return;
    }
    if (!time) {
      setError("Select a preferred time.");
      return;
    }
    setError("");
    soundEngine.play("celebrate");
    onSavePlan({
      date,
      time,
      activity,
      note: note.trim(),
      scheduledAt: new Date().toISOString(),
    });
  };

  const handleCopySummary = async () => {
    if (!plannedDate) return;
    const lines = [
      "CASE #404 — OFFICIAL APPOINTMENT SUMMONS",
      `Activity: ${plannedDate.activity}`,
      `Date: ${plannedDate.date}`,
      `Time: ${plannedDate.time}`,
      plannedDate.note ? `Note: ${plannedDate.note}` : null,
      "Status: Scheduled. Try not to disappear 😂",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      soundEngine.play("blip");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <motion.section
      key="screen-yes-ending"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="editorial-card relative overflow-hidden p-6 sm:p-10">
        {/* Celebratory Confetti Rain */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden" aria-hidden="true">
          {CONFETTI_PIECES.map((piece, idx) => (
            <motion.span
              key={idx}
              initial={{ y: -20, opacity: 0, rotate: 0 }}
              animate={{
                y: [0, 90],
                opacity: [1, 1, 0],
                rotate: [0, piece.rotate * 4],
              }}
              transition={{
                duration: 2.2,
                delay: piece.delay,
                repeat: 1,
                ease: "easeOut",
              }}
              style={{ left: piece.left, backgroundColor: piece.color }}
              className="absolute top-0 h-3 w-3 border border-[#111111]"
            />
          ))}
        </div>

        {/* Header Stamp */}
        <div className="relative mb-6 flex items-center justify-between gap-2 border-b-2 border-[#111111] pb-4">
          <span className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[#FF3B1D]">
            <PartyPopper className="h-4 w-4" />
            {yesEnding.stamp}
          </span>
        </div>

        {/* Hero Celebration */}
        <div className="text-center">
          <CelebrationCaseIllustration />

          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.02] tracking-tight text-[#111111] sm:text-4xl">
            {yesEnding.heading}
          </h2>

          <p className="mt-3 text-base font-medium text-[#55524D] sm:text-lg">
            {yesEnding.subtitle}
          </p>

          {!plannerOpen && !plannedDate && (
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  soundEngine.play("stamp");
                  onOpenPlanner();
                }}
                className="editorial-btn inline-flex items-center justify-center gap-2.5 bg-[#FF3B1D] px-7 py-4 font-display text-base font-bold uppercase tracking-wide text-white sm:text-lg cursor-pointer"
              >
                <Calendar className="h-5 w-5" />
                <span>{yesEnding.cta}</span>
              </button>
            </div>
          )}
        </div>

        {/* Date Planner Form */}
        {plannerOpen && !plannedDate && (
          <motion.form
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="mt-8 border-t-2 border-[#111111] pt-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                Official Appointment Planner
              </h3>
              <span className="font-mono-code text-[11px] font-bold uppercase text-[#FF3B1D]">
                NO GHOSTING CLAUSE
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Date Picker */}
              <div>
                <label
                  htmlFor="date-picker"
                  className="mb-1.5 flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#FF3B1D]" />
                  Pick a date
                </label>
                <input
                  id="date-picker"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border-2 border-[#111111] bg-[#F6F2EA] px-3 py-2.5 font-mono-code text-sm font-medium text-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Preferred Time */}
              <div>
                <label
                  htmlFor="time-picker"
                  className="mb-1.5 flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#FF3B1D]" />
                  Preferred time
                </label>
                <input
                  id="time-picker"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border-2 border-[#111111] bg-[#F6F2EA] px-3 py-2.5 font-mono-code text-sm font-medium text-[#111111] focus:bg-white focus:outline-none"
                />
                <div className="mt-2 flex gap-1.5">
                  {QUICK_TIMES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        soundEngine.play("blip");
                        setTime(preset);
                      }}
                      className={`border border-[#111111] px-2 py-0.5 font-mono-code text-[11px] font-semibold cursor-pointer ${
                        time === preset
                          ? "bg-[#111111] text-white"
                          : "bg-[#FFFDF9] text-[#111111] hover:bg-[#EFE9DC]"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Activity Options */}
            <div className="mt-5">
              <span className="mb-2 block font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111]">
                Choose the mission
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {yesEnding.activities.map((option) => {
                  const selected = activity === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        soundEngine.play("click");
                        setActivity(option);
                      }}
                      className={`editorial-btn flex items-center justify-center gap-1.5 px-3 py-2.5 font-display text-sm font-bold cursor-pointer ${
                        selected
                          ? "bg-[#111111] text-white"
                          : "bg-[#FFFDF9] text-[#111111] hover:bg-[#FFE8E3]"
                      }`}
                    >
                      {ACTIVITY_ICONS[option]}
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div className="mt-5">
              <label
                htmlFor="date-note"
                className="mb-1.5 block font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111]"
              >
                Optional note (alibi, cravings, rules)
              </label>
              <textarea
                id="date-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Example: Somewhere with good coffee and zero interrogation..."
                className="w-full resize-none border-2 border-[#111111] bg-[#F6F2EA] p-3 text-sm text-[#111111] placeholder:text-[#55524D]/70 focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p className="mt-3 font-mono-code text-xs font-bold text-[#FF3B1D]">
                ⚠ {error}
              </p>
            )}

            <button
              type="submit"
              className="editorial-btn mt-6 flex w-full items-center justify-center gap-2 bg-[#FF3B1D] px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-white cursor-pointer"
            >
              <Check className="h-5 w-5" />
              <span>LOCK IN APPOINTMENT</span>
            </button>
          </motion.form>
        )}

        {/* Scheduled Confirmation */}
        {plannedDate && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 border-2 border-[#111111] bg-[#F6F2EA] p-5 sm:p-6"
          >
            <div className="mb-3 inline-block border-2 border-[#111111] bg-[#FF3B1D] px-2.5 py-0.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white">
              STATUS: ON THE CALENDAR
            </div>

            <p className="font-display text-xl font-bold text-[#111111] sm:text-2xl">
              {yesEnding.finalMessage}
            </p>

            <dl className="mt-4 grid gap-2 border-y-2 border-dashed border-[#111111]/30 py-3 font-mono-code text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[#55524D]">ACTIVITY</dt>
                <dd className="mt-0.5 font-bold text-[#111111]">
                  {plannedDate.activity}
                </dd>
              </div>
              <div>
                <dt className="text-[#55524D]">DATE</dt>
                <dd className="mt-0.5 font-bold text-[#111111]">
                  {plannedDate.date}
                </dd>
              </div>
              <div>
                <dt className="text-[#55524D]">TIME</dt>
                <dd className="mt-0.5 font-bold text-[#111111]">
                  {plannedDate.time}
                </dd>
              </div>
            </dl>

            {plannedDate.note && (
              <p className="mt-3 font-mono-code text-xs text-[#33312E]">
                <span className="font-bold">NOTE:</span> {plannedDate.note}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="editorial-btn inline-flex items-center gap-2 bg-[#111111] px-4 py-2.5 font-mono-code text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF3B1D]" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY DETAILS TO SEND BACK</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.play("click");
                  onEditPlan();
                }}
                className="border-2 border-[#111111] bg-[#FFFDF9] px-4 py-2.5 font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#EFE9DC] cursor-pointer"
              >
                CHANGE DETAILS
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
