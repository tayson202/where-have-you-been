"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, FileWarning, Siren } from "lucide-react";
import { INVESTIGATION_CONFIG } from "@/config/investigation";
import { DetectiveHeroIllustration } from "./Illustrations";
import { soundEngine } from "@/lib/sound";

interface ScreenCaseProps {
  onEnter: () => void;
}

export function ScreenCase({ onEnter }: ScreenCaseProps) {
  const [redactedRevealed, setRedactedRevealed] = useState(false);

  return (
    <motion.section
      key="screen-case"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-3xl"
    >
      <div className="editorial-card relative overflow-hidden p-6 sm:p-10">
        {/* Top Classified Editorial Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111] pb-4">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[#FF3B1D]">
            <Siren className="h-4 w-4 animate-pulse" />
            <span>URGENT INQUIRY</span>
          </div>
          <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#55524D]">
            {INVESTIGATION_CONFIG.smallText}
          </span>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.95fr]">
          {/* Left Column: Editorial Headline & CTA */}
          <div>
            <motion.div
              initial={{ rotate: -2, scale: 0.9 }}
              animate={{ rotate: -2, scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 240 }}
              className="mb-4 inline-block border-2 border-[#111111] bg-[#FFE8E3] px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#FF3B1D]"
            >
              PRIORITY LEVEL: MILDLY DRAMATIC
            </motion.div>

            <h1 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-[#111111] sm:text-5xl md:text-[3.35rem]">
              {INVESTIGATION_CONFIG.title}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-[#33312E] sm:text-lg">
              {INVESTIGATION_CONFIG.subtitle}
            </p>

            {/* Funny Interactive Redacted Evidence Note */}
            <button
              type="button"
              onClick={() => {
                soundEngine.play("blip");
                setRedactedRevealed((prev) => !prev);
              }}
              className="mt-5 flex w-full items-center justify-between gap-3 border-2 border-dashed border-[#111111]/40 bg-[#F6F2EA] px-3.5 py-2.5 text-left transition-colors hover:border-[#111111] cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileWarning className="h-4 w-4 shrink-0 text-[#FF3B1D]" />
                <span className="font-mono-code text-xs text-[#111111]">
                  {redactedRevealed ? (
                    <span>
                      Suspect seen active online, still hasn&apos;t replied.
                    </span>
                  ) : (
                    <span>
                      EVIDENCE LOG:{" "}
                      <span className="bg-[#111111] px-1.5 py-0.5 text-[#111111] select-none">
                        CLASSIFIED FILE
                      </span>
                    </span>
                  )}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#FF3B1D]">
                <Eye className="h-3 w-3" />
                {redactedRevealed ? "Hide" : "Peek"}
              </span>
            </button>

            {/* Main CTA */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  soundEngine.play("stamp");
                  onEnter();
                }}
                className="editorial-btn group inline-flex w-full items-center justify-center gap-3 bg-[#FF3B1D] px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-white sm:w-auto sm:text-lg cursor-pointer"
              >
                <span>{INVESTIGATION_CONFIG.enterCta}</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 font-mono-code text-[11px] text-[#55524D]">
                Estimated interrogation time: ~90 seconds. Honesty strongly
                encouraged.
              </p>
            </div>
          </div>

          {/* Right Column: Detective Illustration */}
          <div className="pt-2 md:pt-0">
            <DetectiveHeroIllustration />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
