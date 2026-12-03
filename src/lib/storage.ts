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

const STORAGE_KEY = "where-have-you-been-case-404-v1";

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

function normalizeStage(stage?: ScreenStage): ScreenStage {
  if (!stage) return "case";
  if (stage === "loading-interrogation") return "interrogation";
  if (stage === "loading-verdict") return "verdict";
  return stage;
}

export function getInvestigationServerSnapshot(): InvestigationState {
  return DEFAULT_INVESTIGATION_STATE;
}

export function getInvestigationSnapshot(): InvestigationState {
  if (typeof window === "undefined") return DEFAULT_INVESTIGATION_STATE;
  if (cachedState) return cachedState;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedState = {
        ...DEFAULT_INVESTIGATION_STATE,
        sessionId: createSessionId(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedState));
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<InvestigationState>;
    cachedState = {
      ...DEFAULT_INVESTIGATION_STATE,
      ...parsed,
      sessionId: parsed.sessionId || createSessionId(),
      stage: normalizeStage(parsed.stage),
    };
    return cachedState;
  } catch {
    cachedState = {
      ...DEFAULT_INVESTIGATION_STATE,
      sessionId: createSessionId(),
    };
    return cachedState;
  }
}

export function subscribeInvestigationStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateInvestigationState(
  updater: (prev: InvestigationState) => InvestigationState
): void {
  const current = getInvestigationSnapshot();
  const next = updater(current);
  cachedState = next;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }

  listeners.forEach((listener) => listener());
}

export function resetInvestigationState(): void {
  const next: InvestigationState = {
    ...DEFAULT_INVESTIGATION_STATE,
    sessionId: createSessionId(),
  };
  cachedState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore errors
    }
  }
  listeners.forEach((listener) => listener());
}
