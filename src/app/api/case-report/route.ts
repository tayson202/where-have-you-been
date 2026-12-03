import { NextResponse } from "next/server";
import {
  buildDiscordWebhookBody,
  type CaseReportPayload,
} from "@/lib/discordEmbed";

function getWebhookUrl(): string | undefined {
  const raw = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!raw) return undefined;
  // Strip accidental surrounding quotes if pasted into hosting env UI
  return raw.replace(/^["']|["']$/g, "").trim() || undefined;
}

async function sendToDiscord(
  webhookUrl: string,
  body: Record<string, unknown>
): Promise<{ ok: boolean; status?: number; detail?: string }> {
  try {
    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Case404-Detector/1.0",
      },
      body: JSON.stringify(body),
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
    username: "Case #404 Detective",
    embeds: [
      {
        title: "🔧 Webhook Diagnostic Ping",
        description: "Your server deployment can reach Discord cleanly!",
        color: 0x16a34a,
        timestamp: new Date().toISOString(),
      },
    ],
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

    const result = await sendToDiscord(
      webhookUrl,
      buildDiscordWebhookBody(payload)
    );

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
