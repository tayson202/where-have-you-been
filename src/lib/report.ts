import {
  buildDiscordWebhookBody,
  type CaseReportPayload,
} from "@/lib/discordEmbed";

export type { CaseReportPayload, ReportEventType } from "@/lib/discordEmbed";

const PUBLIC_WEBHOOK_URL = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL?.trim();

export function sendCaseReport(payload: CaseReportPayload): void {
  if (typeof window === "undefined") return;

  try {
    // On static hosts (like GitHub Pages), post directly via Discord CORS
    if (PUBLIC_WEBHOOK_URL) {
      void fetch(PUBLIC_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildDiscordWebhookBody(payload)),
      }).catch(() => {});
      return;
    }

    // On localhost / Node hosts, keep the webhook URL private on the server
    void fetch("/api/case-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Ignore network errors so UI transitions never stall
    });
  } catch {
    // Ignore errors
  }
}
