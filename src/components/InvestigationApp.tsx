"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence } from "framer-motion";
import {
  INVESTIGATION_CONFIG,
  type AnswerChoice,
  type InvestigationQuestion,
} from "@/config/investigation";
import {
  getInvestigationServerSnapshot,
  getInvestigationSnapshot,
  resetInvestigationState,
  subscribeInvestigationStore,
  updateInvestigationState,
  type PlannedDate,
} from "@/lib/storage";
import { soundEngine } from "@/lib/sound";
import { sendCaseReport } from "@/lib/report";
import { TopBar } from "./TopBar";
import { LoadingInterstitial } from "./LoadingInterstitial";
import { ScreenCase } from "./ScreenCase";
import { ScreenInterrogation } from "./ScreenInterrogation";
import { ScreenVerdict } from "./ScreenVerdict";
import { ScreenYesEnding } from "./ScreenYesEnding";
import { ScreenNoEnding } from "./ScreenNoEnding";

export function InvestigationApp() {
  // Sound is disabled by default per specification
  const [soundEnabled, setSoundEnabled] = useState(false);
  const state = useSyncExternalStore(
    subscribeInvestigationStore,
    getInvestigationSnapshot,
    getInvestigationServerSnapshot
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Notify Discord once per browser session when someone opens the page
    const sessionKey = `whyb-opened-${state.sessionId}`;
    try {
      if (!window.sessionStorage.getItem(sessionKey)) {
        window.sessionStorage.setItem(sessionKey, "1");
        sendCaseReport({
          event: "opened",
          sessionId: state.sessionId,
        });
      }
    } catch {
      // Ignore sessionStorage errors
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.sessionId]);

  const totalQuestions = INVESTIGATION_CONFIG.questions.length;
  const safeQuestionIndex = Math.min(
    state.currentQuestionIndex,
    Math.max(0, totalQuestions - 1)
  );
  const currentQuestion = INVESTIGATION_CONFIG.questions[safeQuestionIndex];

  const { progressPercent, stageLabel } = useMemo(() => {
    switch (state.stage) {
      case "case":
        return { progressPercent: 8, stageLabel: "File Opened" };
      case "loading-interrogation":
        return { progressPercent: 16, stageLabel: "Gathering Evidence" };
      case "interrogation": {
        const stepProgress =
          18 + ((safeQuestionIndex + 1) / totalQuestions) * 56;
        return {
          progressPercent: Math.round(stepProgress),
          stageLabel: `Interrogation ${safeQuestionIndex + 1}/${totalQuestions}`,
        };
      }
      case "loading-verdict":
        return { progressPercent: 82, stageLabel: "Summoning Jury" };
      case "verdict":
        return { progressPercent: 90, stageLabel: "Final Verdict" };
      case "ending-yes":
        return { progressPercent: 100, stageLabel: "Season 2 Approved" };
      case "ending-no":
        return { progressPercent: 100, stageLabel: "Case Closed" };
    }
  }, [state.stage, safeQuestionIndex, totalQuestions]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.play("blip");
    }
  };

  const handleEnterInvestigation = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    sendCaseReport({
      event: "entered",
      sessionId: state.sessionId,
    });

    updateInvestigationState((prev) => ({
      ...prev,
      stage: "loading-interrogation",
      currentQuestionIndex: 0,
    }));

    timerRef.current = setTimeout(() => {
      soundEngine.play("blip");
      updateInvestigationState((prev) => ({
        ...prev,
        stage: "interrogation",
      }));
    }, 1750);
  };

  const handleSelectAnswer = (
    question: InvestigationQuestion,
    choice: AnswerChoice
  ) => {
    sendCaseReport({
      event: "answer",
      sessionId: state.sessionId,
      questionIndex: safeQuestionIndex,
      questionPrompt: question.prompt,
      choiceLabel: choice.label,
    });

    updateInvestigationState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [question.id]: {
          questionId: question.id,
          questionPrompt: question.prompt,
          choiceId: choice.id,
          choiceLabel: choice.label,
          answeredAt: new Date().toISOString(),
        },
      },
    }));
  };

  const handleAdvanceQuestion = () => {
    if (safeQuestionIndex < totalQuestions - 1) {
      updateInvestigationState((prev) => ({
        ...prev,
        currentQuestionIndex: safeQuestionIndex + 1,
      }));
      return;
    }

    // Finished last question -> dramatic courtroom loading transition
    if (timerRef.current) clearTimeout(timerRef.current);
    updateInvestigationState((prev) => ({
      ...prev,
      stage: "loading-verdict",
    }));

    timerRef.current = setTimeout(() => {
      soundEngine.play("verdict");
      updateInvestigationState((prev) => ({
        ...prev,
        stage: "verdict",
      }));
    }, 1850);
  };

  const handleVerdict = (choice: "yes" | "no") => {
    const answersSummary = INVESTIGATION_CONFIG.questions
      .map((q) => {
        const recorded = state.answers[q.id];
        return recorded
          ? { question: q.prompt, answer: recorded.choiceLabel }
          : null;
      })
      .filter((item): item is { question: string; answer: string } =>
        Boolean(item)
      );

    sendCaseReport({
      event: "verdict",
      sessionId: state.sessionId,
      verdictChoice: choice,
      answersSummary,
    });

    updateInvestigationState((prev) => ({
      ...prev,
      verdictChoice: choice,
      stage: choice === "yes" ? "ending-yes" : "ending-no",
    }));
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    soundEngine.play("click");
    resetInvestigationState();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar
        caseNumber={INVESTIGATION_CONFIG.caseNumber}
        progressPercent={progressPercent}
        stageLabel={stageLabel}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        canReset={state.stage !== "case"}
        onReset={handleReset}
      />

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <AnimatePresence mode="wait">
          {state.stage === "case" && (
            <ScreenCase onEnter={handleEnterInvestigation} />
          )}

          {state.stage === "loading-interrogation" && (
            <LoadingInterstitial
              badge="FBI CONSULTATION IN PROGRESS"
              messages={INVESTIGATION_CONFIG.loadingMessages.toInterrogation}
            />
          )}

          {state.stage === "interrogation" && currentQuestion && (
            <ScreenInterrogation
              questionIndex={safeQuestionIndex}
              totalQuestions={totalQuestions}
              question={currentQuestion}
              selectedChoiceId={state.answers[currentQuestion.id]?.choiceId}
              onSelectAnswer={handleSelectAnswer}
              onAdvance={handleAdvanceQuestion}
            />
          )}

          {state.stage === "loading-verdict" && (
            <LoadingInterstitial
              badge="COURTROOM PREPARATIONS"
              messages={INVESTIGATION_CONFIG.loadingMessages.toVerdict}
            />
          )}

          {state.stage === "verdict" && (
            <ScreenVerdict onVerdict={handleVerdict} />
          )}

          {state.stage === "ending-yes" && (
            <ScreenYesEnding
              plannerOpen={state.plannerOpen}
              plannedDate={state.plannedDate}
              onOpenPlanner={() =>
                updateInvestigationState((prev) => ({
                  ...prev,
                  plannerOpen: true,
                }))
              }
              onSavePlan={(plan: PlannedDate) => {
                sendCaseReport({
                  event: "date_planned",
                  sessionId: state.sessionId,
                  plannedDate: {
                    date: plan.date,
                    time: plan.time,
                    activity: plan.activity,
                    note: plan.note,
                  },
                });
                updateInvestigationState((prev) => ({
                  ...prev,
                  plannerOpen: true,
                  plannedDate: plan,
                }));
              }}
              onEditPlan={() =>
                updateInvestigationState((prev) => ({
                  ...prev,
                  plannerOpen: true,
                  plannedDate: null,
                }))
              }
            />
          )}

          {state.stage === "ending-no" && (
            <ScreenNoEnding
              caseArchived={state.caseArchived}
              onCloseCase={() => {
                sendCaseReport({
                  event: "case_closed",
                  sessionId: state.sessionId,
                });
                updateInvestigationState((prev) => ({
                  ...prev,
                  caseArchived: true,
                }));
              }}
              onRestart={handleReset}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-[#111111]/15 py-4 text-center font-mono-code text-[11px] uppercase tracking-wider text-[#55524D]">
        {INVESTIGATION_CONFIG.smallText} — Answers stored locally on this device
      </footer>
    </div>
  );
}
