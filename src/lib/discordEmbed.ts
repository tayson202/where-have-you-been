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

const COLORS = {
  red: 0xff3b1d,
  ink: 0x111111,
  green: 0x16a34a,
  muted: 0x55524d,
};

export function buildDiscordEmbed(
  payload: CaseReportPayload
): Record<string, unknown> {
  const sessionTag = `Session \`${payload.sessionId}\``;
  const timestamp = new Date().toISOString();

  switch (payload.event) {
    case "opened":
      return {
        title: "👀 Suspect Opened the Website",
        description: `Someone just loaded **WHERE HAVE YOU BEEN?!** (${sessionTag})`,
        color: COLORS.ink,
        timestamp,
      };

    case "entered":
      return {
        title: "🚨 Interrogation Started!",
        description: `The suspect clicked **ENTER THE INVESTIGATION** (${sessionTag})`,
        color: COLORS.red,
        timestamp,
      };

    case "answer":
      return {
        title: `📝 Question ${(payload.questionIndex ?? 0) + 1} Answered`,
        color: COLORS.red,
        fields: [
          {
            name: "Question",
            value: payload.questionPrompt || "Unknown question",
          },
          {
            name: "Her Choice",
            value: `**${payload.choiceLabel || "Unknown"}**`,
          },
        ],
        footer: { text: `Case #404 • ${payload.sessionId}` },
        timestamp,
      };

    case "verdict": {
      const isYes = payload.verdictChoice === "yes";
      const summaryLines =
        payload.answersSummary && payload.answersSummary.length > 0
          ? payload.answersSummary
              .map(
                (item, idx) =>
                  `**${idx + 1}.** ${item.question}\n→ *${item.answer}*`
              )
              .join("\n\n")
          : "No recorded answers.";

      return {
        title: isYes
          ? "🎉 FINAL VERDICT: YES, WHY NOT 😂"
          : "💀 FINAL VERDICT: NO, CASE CLOSED",
        description: isYes
          ? "The suspect agreed to another episode!"
          : "The suspect chose to close the case.",
        color: isYes ? COLORS.green : COLORS.muted,
        fields: [
          {
            name: "Full Transcript",
            value: summaryLines.slice(0, 1024),
          },
        ],
        footer: { text: `Case #404 • ${payload.sessionId}` },
        timestamp,
      };
    }

    case "date_planned":
      return {
        title: "📅 Date Appointment Scheduled!",
        description: "The suspect locked in a date plan.",
        color: COLORS.green,
        fields: [
          {
            name: "Activity",
            value: payload.plannedDate?.activity || "—",
            inline: true,
          },
          {
            name: "Date",
            value: payload.plannedDate?.date || "—",
            inline: true,
          },
          {
            name: "Time",
            value: payload.plannedDate?.time || "—",
            inline: true,
          },
          ...(payload.plannedDate?.note
            ? [{ name: "Note", value: payload.plannedDate.note }]
            : []),
        ],
        footer: { text: `Case #404 • ${payload.sessionId}` },
        timestamp,
      };

    case "case_closed":
      return {
        title: "📁 Case Archived",
        description: `The suspect clicked **CLOSE CASE** (${sessionTag}).`,
        color: COLORS.muted,
        timestamp,
      };
  }
}

export function buildDiscordWebhookBody(payload: CaseReportPayload) {
  return {
    username: "Case #404 Detective",
    embeds: [buildDiscordEmbed(payload)],
  };
}
