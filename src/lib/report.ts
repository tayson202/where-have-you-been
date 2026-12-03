export type ReportEventType =
  | "opened"
  | "entered"
  | "answer"
  | "verdict"
  | "date_planned"
  | "case_closed";

export interface CaseReportPayload {
  event: ReportEventType;
  sessionId: string;
  questionIndex?: number;
  questionPrompt?: string;
  choiceLabel?: string;
  verdictChoice?: "yes" | "no";
  answersSummary?: Array<{ question: string; answer: string }>;
  plannedDate?: {
    date: string;
    time: string;
    activity: string;
    note?: string;
  };
}

export function sendCaseReport(payload: CaseReportPayload): void {
  if (typeof window === "undefined") return;

  try {
    void fetch("/api/case-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Ignore network errors so UI transitions never stall
    });
  } catch {
    // Ignore errors
  }
}
