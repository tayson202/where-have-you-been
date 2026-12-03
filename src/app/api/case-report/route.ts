import { NextResponse } from "next/server";

type ReportEventType =
  | "opened"
  | "entered"
  | "answer"
  | "verdict"
  | "date_planned"
  | "case_closed";

interface CaseReportPayload {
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

function getWebhookUrl(): string | undefined {
  const raw = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!raw) return undefined;
  // Strip accidental surrounding quotes if pasted into hosting env UI
  return raw.replace(/^["']|["']$/g, "").trim() || undefined;
}

function buildDiscordEmbed(payload: CaseReportPayload) {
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

async function sendToDiscord(
  webhookUrl: string,
  embed: Record<string, unknown>
): Promise<{ ok: boolean; status?: number; detail?: string }> {
  try {
    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Case404-Detector/1.0",
      },
      body: JSON.stringify({
        username: "Case #404 Detective",
        embeds: [embed],
      }),
    });

    if (!discordRes.ok) {
      const errorText = await discordRes.text().catch(() => "");
      console.error(
        `[case-report] Discord API rejected webhook (${discordRes.status}): ${errorText}`
      );
      return {
        ok: false,
        status: discordRes.status,
        detail: errorText.slice(0, 200),
      };
    }

    return { ok: true, status: discordRes.status };
  } catch (err) {
    const message = err instanceof Error ? err.message : "network_error";
    console.error("[case-report] Failed to post to Discord:", err);
    return { ok: false, detail: message };
  }
}

export async function GET(request: Request) {
  const webhookUrl = getWebhookUrl();
  const url = new URL(request.url);
  const shouldPing = url.searchParams.get("ping") === "1";

  if (!shouldPing) {
    return NextResponse.json({
      ok: true,
      configured: Boolean(webhookUrl),
    });
  }

  if (!webhookUrl) {
    return NextResponse.json({
      ok: false,
      configured: false,
      error: "DISCORD_WEBHOOK_URL is not set on this deployment.",
    });
  }

  const result = await sendToDiscord(webhookUrl, {
    title: "🔧 Vercel Webhook Diagnostic Ping",
    description: "Your hosted deployment can reach Discord cleanly!",
    color: COLORS.green,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({
    configured: true,
    ...result,
  });
}

export async function POST(request: Request) {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    console.warn("[case-report] DISCORD_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      { ok: false, error: "webhook_not_configured" },
      { status: 500 }
    );
  }

  try {
    const payload = (await request.json()) as CaseReportPayload;
    if (!payload || !payload.event || !payload.sessionId) {
      return NextResponse.json(
        { ok: false, error: "invalid_payload" },
        { status: 400 }
      );
    }

    const embed = buildDiscordEmbed(payload);
    const result = await sendToDiscord(webhookUrl, embed);

    if (!result.ok) {
      return NextResponse.json(result, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[case-report] Invalid request:", err);
    return NextResponse.json(
      { ok: false, error: "invalid_request" },
      { status: 400 }
    );
  }
}
