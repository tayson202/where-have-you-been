"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";
import { INVESTIGATION_CONFIG } from "@/config/investigation";
import { CourtroomGavelIllustration } from "./Illustrations";
import { soundEngine } from "@/lib/sound";

interface ScreenVerdictProps {
  onVerdict: (choice: "yes" | "no") => void;
}

export function ScreenVerdict({ onVerdict }: ScreenVerdictProps) {
  const { verdict } = INVESTIGATION_CONFIG;

  return (
    <motion.section
      key="screen-verdict"
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      {/* Dramatic Courtroom Spotlight Card (dark editorial contrast) */}
      <div className="relative overflow-hidden border-2 border-[#111111] bg-[#111111] p-6 text-[#FFFDF9] shadow-[8px_8px_0px_#FF3B1D] sm:p-10">
        {/* Top Courtroom Banner */}
        <div className="mb-6 flex items-center justify-between gap-2 border-b border-white/20 pb-4">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[#FF3B1D]">
            <Scale className="h-4 w-4" />
            <span>{verdict.eyebrow}</span>
          </div>
          <span className="border border-white/30 px-2 py-0.5 font-mono-code text-[10px] uppercase tracking-widest text-white/75">
            NO TRICKS
          </span>
        </div>

        <CourtroomGavelIllustration />

        <div className="mt-5 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="font-display text-3xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl"
          >
            {verdict.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mx-auto mt-5 max-w-lg text-lg font-medium leading-relaxed text-[#F6F2EA]/90 sm:text-xl"
          >
            {verdict.question}
          </motion.p>
        </div>

        {/* Two Equally Accessible Choices — NO moving/disabled NO button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="mt-9 grid gap-4 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.play("celebrate");
              onVerdict("yes");
            }}
            className="flex min-h-[64px] items-center justify-center border-2 border-[#FFFDF9] bg-[#FF3B1D] px-5 py-4 font-display text-base font-bold uppercase tracking-wide text-white shadow-[4px_4px_0px_#FFFDF9] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 sm:text-lg cursor-pointer"
          >
            {verdict.yesLabel}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play("caseClosed");
              onVerdict("no");
            }}
            className="flex min-h-[64px] items-center justify-center border-2 border-[#FFFDF9] bg-[#FFFDF9] px-5 py-4 font-display text-base font-bold uppercase tracking-wide text-[#111111] shadow-[4px_4px_0px_#FF3B1D] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 sm:text-lg cursor-pointer"
          >
            {verdict.noLabel}
          </button>
        </motion.div>

        <p className="mt-6 text-center font-mono-code text-[11px] uppercase tracking-wider text-white/55">
          Both options work normally. Honest answers only.
        </p>
      </div>
    </motion.section>
  );
}
