"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, Sparkles } from "lucide-react";
import {
  INVESTIGATION_CONFIG,
  type AnswerChoice,
  type InvestigationQuestion,
} from "@/config/investigation";
import { soundEngine } from "@/lib/sound";

interface ScreenInterrogationProps {
  questionIndex: number;
  totalQuestions: number;
  question: InvestigationQuestion;
  selectedChoiceId?: string;
  onSelectAnswer: (question: InvestigationQuestion, choice: AnswerChoice) => void;
  onAdvance: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function ScreenInterrogation({
  questionIndex,
  totalQuestions,
  question,
  selectedChoiceId,
  onSelectAnswer,
  onAdvance,
}: ScreenInterrogationProps) {
  const [activeReaction, setActiveReaction] = useState<AnswerChoice | null>(null);

  const handleChoiceClick = (choice: AnswerChoice) => {
    soundEngine.play("stamp");
    onSelectAnswer(question, choice);
    setActiveReaction(choice);
  };

  const handleContinue = () => {
    soundEngine.play("click");
    setActiveReaction(null);
    onAdvance();
  };

  const isLastQuestion = questionIndex === totalQuestions - 1;

  return (
    <motion.section
      key={`question-screen-${question.id}`}
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -32 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      {/* Question Dossier Card */}
      <div className="editorial-card relative p-6 sm:p-9">
        {/* Evidence Trail Dots + Question Counter */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111111] pb-4">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold uppercase tracking-widest text-[#FF3B1D]">
            <FileText className="h-4 w-4" />
            <span>{question.exhibitCode}</span>
          </div>

          <div className="flex items-center gap-1.5" aria-label={`Question ${questionIndex + 1} of ${totalQuestions}`}>
            {INVESTIGATION_CONFIG.questions.map((q, idx) => {
              const isCurrent = idx === questionIndex;
              const isDone = idx < questionIndex;
              return (
                <span
                  key={q.id}
                  className={`inline-flex h-6 min-w-6 items-center justify-center border-2 border-[#111111] px-1.5 font-mono-code text-[11px] font-bold transition-colors ${
                    isCurrent
                      ? "bg-[#FF3B1D] text-white"
                      : isDone
                        ? "bg-[#111111] text-white"
                        : "bg-[#F6F2EA] text-[#111111]/50"
                  }`}
                >
                  {idx + 1}
                </span>
              );
            })}
          </div>
        </div>

        {/* Question Prompt */}
        <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#111111] sm:text-4xl">
          {question.prompt}
        </h2>

        {question.subnote && (
          <p className="mt-2.5 font-mono-code text-xs text-[#55524D] sm:text-sm">
            {question.subnote}
          </p>
        )}

        {/* 3 Interactive Choices */}
        <div className="mt-7 space-y-3.5">
          {question.choices.map((choice, idx) => {
            const isSelected =
              activeReaction?.id === choice.id ||
              (!activeReaction && selectedChoiceId === choice.id);

            return (
              <motion.button
                key={choice.id}
                type="button"
                disabled={Boolean(activeReaction)}
                onClick={() => handleChoiceClick(choice)}
                whileHover={activeReaction ? undefined : { x: 4 }}
                whileTap={activeReaction ? undefined : { scale: 0.99 }}
                className={`editorial-btn group flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5 cursor-pointer disabled:cursor-default ${
                  isSelected
                    ? "bg-[#111111] text-white"
                    : "bg-[#FFFDF9] text-[#111111] hover:bg-[#FFE8E3]"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] font-mono-code text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-[#FF3B1D] text-white border-white/20"
                        : "bg-[#F6F2EA] text-[#111111] group-hover:bg-[#FF3B1D] group-hover:text-white"
                    }`}
                  >
                    {OPTION_LETTERS[idx] ?? idx + 1}
                  </span>
                  <span className="font-display text-base font-bold sm:text-lg">
                    {choice.label}
                  </span>
                </div>

                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isSelected
                      ? "text-[#FF3B1D]"
                      : "text-[#111111]/40 group-hover:translate-x-1 group-hover:text-[#FF3B1D]"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-6 flex items-center justify-between font-mono-code text-[11px] uppercase tracking-wider text-[#55524D]">
          <span>QUESTION 0{questionIndex + 1} / 0{totalQuestions}</span>
          <span>RECORDED ON THE RECORD</span>
        </div>
      </div>

      {/* Contextual Meme-Style Reaction Popup */}
      <AnimatePresence>
        {activeReaction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#111111]/55 p-4 backdrop-blur-[2px] sm:items-center"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reaction-title"
              initial={{ opacity: 0, y: 28, scale: 0.92, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="w-full max-w-md border-2 border-[#111111] bg-[#FFFDF9] p-6 shadow-[8px_8px_0px_#111111]"
            >
              {/* Stamp Header */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <motion.span
                  initial={{ scale: 1.35, rotate: -8 }}
                  animate={{ scale: 1, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 380, damping: 18 }}
                  className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#FF3B1D] px-2.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white"
                >
                  <Sparkles className="h-3 w-3" />
                  {activeReaction.reactionBadge}
                </motion.span>
                <span className="text-3xl leading-none" aria-hidden="true">
                  {activeReaction.reactionEmoji}
                </span>
              </div>

              {/* Selected Quote */}
              <div className="mb-4 border-l-4 border-[#111111] bg-[#F6F2EA] px-3 py-2 font-mono-code text-xs text-[#55524D]">
                You answered: <strong className="text-[#111111]">&ldquo;{activeReaction.label}&rdquo;</strong>
              </div>

              <h3
                id="reaction-title"
                className="font-display text-2xl font-bold leading-snug text-[#111111]"
              >
                {activeReaction.reactionTitle}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#33312E] sm:text-base">
                {activeReaction.reactionBody}
              </p>

              <button
                type="button"
                autoFocus
                onClick={handleContinue}
                className="editorial-btn mt-6 flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF3B1D] cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isLastQuestion ? "PROCEED TO FINAL VERDICT" : "NEXT QUESTION"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
