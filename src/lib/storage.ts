import type { ActivityOption } from "@/config/investigation";

export type ScreenStage =
  | "case"
  | "loading-interrogation"
  | "interrogation"
  | "loading-verdict"
  | "verdict"
  | "ending-yes"
  | "ending-no";

export interface RecordedAnswer {
  questionId: string;
  questionPrompt: string;
  choiceId: string;
  choiceLabel: string;
  answeredAt: string;
}

export interface PlannedDate {
  date: string;
  time: string;
  activity: ActivityOption;
  note: string;
  scheduledAt: string;
}

export interface InvestigationState {
  sessionId: string;
  stage: ScreenStage;
  currentQuestionIndex: number;
  answers: Record<string, RecordedAnswer>;
  verdictChoice: "yes" | "no" | null;
  plannerOpen: boolean;
  plannedDate: PlannedDate | null;
  caseArchived: boolean;
}

const ANSWERS_STORAGE_KEY = "where-have-you-been-case-404-answers-v1";

function createSessionId(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CASE-${rand}`;
}

export const DEFAULT_INVESTIGATION_STATE: InvestigationState = {
  sessionId: "CASE-404",
  stage: "case",
  currentQuestionIndex: 0,
  answers: {},
  verdictChoice: null,
  plannerOpen: false,
  plannedDate: null,
  caseArchived: false,
};

let cachedState: InvestigationState | null = null;
const listeners = new Set<() => void>();

export function getInvestigationServerSnapshot(): InvestigationState {
  return DEFAULT_INVESTIGATION_STATE;
}

/**
 * Always starts fresh on Screen 1 ("case") each time the link is opened,
 * while still persisting the visitor's answers locally in localStorage.
 */
export function getInvestigationSnapshot(): InvestigationState {
  if (typeof window === "undefined") return DEFAULT_INVESTIGATION_STATE;
  if (cachedState) return cachedState;

  cachedState = {
    ...DEFAULT_INVESTIGATION_STATE,
    sessionId: createSessionId(),
  };
  return cachedState;
}

export function subscribeInvestigationStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function persistAnswersLocally(state: InvestigationState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      ANSWERS_STORAGE_KEY,
      JSON.stringify({
        sessionId: state.sessionId,
        answers: state.answers,
        verdictChoice: state.verdictChoice,
        plannedDate: state.plannedDate,
        caseArchived: state.caseArchived,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function updateInvestigationState(
  updater: (prev: InvestigationState) => InvestigationState
): void {
  const current = getInvestigationSnapshot();
  const next = updater(current);
  cachedState = next;
  persistAnswersLocally(next);
  listeners.forEach((listener) => listener());
}

export function resetInvestigationState(): void {
  cachedState = {
    ...DEFAULT_INVESTIGATION_STATE,
    sessionId: createSessionId(),
  };
  listeners.forEach((listener) => listener());
}
