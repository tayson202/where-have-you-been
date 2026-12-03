"use client";

import { motion } from "framer-motion";
import { Archive, CheckCircle2, RotateCcw } from "lucide-react";
import { INVESTIGATION_CONFIG } from "@/config/investigation";
import { SadMemeCatIllustration } from "./Illustrations";
import { soundEngine } from "@/lib/sound";

interface ScreenNoEndingProps {
  caseArchived: boolean;
  onCloseCase: () => void;
  onRestart: () => void;
}

export function ScreenNoEnding({
  caseArchived,
  onCloseCase,
  onRestart,
}: ScreenNoEndingProps) {
  const { noEnding } = INVESTIGATION_CONFIG;

  return (
    <motion.section
      key="screen-no-ending"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="editorial-card relative p-6 sm:p-10">
        {/* Top Archive Strip */}
        <div className="mb-6 flex items-center justify-between gap-2 border-b-2 border-[#111111] pb-4">
          <span className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[#55524D]">
            <Archive className="h-4 w-4 text-[#111111]" />
            {noEnding.stamp}
          </span>
          {caseArchived && (
            <motion.span
              initial={{ scale: 1.4, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: -3, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="border-2 border-[#111111] bg-[#111111] px-2.5 py-0.5 font-mono-code text-[11px] font-bold uppercase tracking-widest text-white"
            >
              FILED &amp; CLOSED
            </motion.span>
          )}
        </div>

        <div className="text-center">
          <SadMemeCatIllustration />

          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.04] tracking-tight text-[#111111] sm:text-4xl">
            {noEnding.heading}
          </h2>

          <p className="mt-3 text-lg font-semibold text-[#33312E]">
            {noEnding.subtitle}
          </p>

          <p className="mt-2 font-mono-code text-sm text-[#55524D]">
            {noEnding.smallText}
          </p>

          <div className="mt-8">
            {!caseArchived ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.play("stamp");
                  onCloseCase();
                }}
                className="editorial-btn inline-flex items-center justify-center gap-2 bg-[#111111] px-7 py-4 font-display text-base font-bold uppercase tracking-wide text-white hover:bg-[#FF3B1D] cursor-pointer"
              >
                <Archive className="h-5 w-5" />
                <span>{noEnding.buttonLabel}</span>
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-md border-2 border-[#111111] bg-[#F6F2EA] p-5"
              >
                <div className="flex items-center justify-center gap-2 font-mono-code text-xs font-bold uppercase tracking-wider text-[#111111]">
                  <CheckCircle2 className="h-4 w-4 text-[#FF3B1D]" />
                  <span>Case #404 officially closed.</span>
                </div>
                <p className="mt-2 text-sm text-[#55524D]">
                  Thanks for being straight up. Wishing you all the best!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play("click");
                    onRestart();
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-[#55524D] underline underline-offset-4 hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reopen from the beginning</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
