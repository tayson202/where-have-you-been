"use client";

import { Volume2, VolumeX, RotateCcw, FolderSearch } from "lucide-react";
import { motion } from "framer-motion";

interface TopBarProps {
  caseNumber: string;
  progressPercent: number;
  stageLabel: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  canReset: boolean;
  onReset: () => void;
}

export function TopBar({
  caseNumber,
  progressPercent,
  stageLabel,
  soundEnabled,
  onToggleSound,
  canReset,
  onReset,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#111111] bg-[#F6F2EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Case File Tag */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#111111] px-2.5 py-1 font-mono-code text-[11px] font-bold tracking-wider text-white">
            <FolderSearch className="h-3.5 w-3.5 text-[#FF3B1D]" />
            {caseNumber}
          </span>
          <span className="hidden truncate font-mono-code text-xs font-medium uppercase tracking-wide text-[#55524D] sm:inline">
            {stageLabel}
          </span>
        </div>

        {/* Right: Reset & Sound Toggle */}
        <div className="flex items-center gap-2">
          {canReset && (
            <button
              type="button"
              onClick={onReset}
              title="Restart investigation"
              aria-label="Restart investigation"
              className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#FFFDF9] px-2.5 py-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wide text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            className={`inline-flex items-center gap-1.5 border-2 border-[#111111] px-2.5 py-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wide transition-colors cursor-pointer ${
              soundEnabled
                ? "bg-[#FF3B1D] text-white"
                : "bg-[#FFFDF9] text-[#111111] hover:bg-[#EFE9DC]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>SFX: {soundEnabled ? "ON" : "OFF"}</span>
          </button>
        </div>
      </div>

      {/* Investigation Progress Indicator */}
      <div className="relative h-2 w-full border-t border-[#111111]/20 bg-[#E6DFD1]">
        <motion.div
          className="h-full bg-[#FF3B1D]"
          initial={false}
          animate={{ width: `${Math.max(4, Math.min(100, progressPercent))}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
        />
      </div>
    </header>
  );
}
