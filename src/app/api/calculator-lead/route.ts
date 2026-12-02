import { NextResponse } from "next/server";

import { calculatorLeadSchema } from "@/lib/calculator/schema";
import {
  isTelegramConfigured,
  sendCalculatorLeadToTelegram,
  TelegramConfigError,
  TelegramSendError,
} from "@/lib/calculator/telegram";

function isConfigError(err: unknown): boolean {
  return (
    err instanceof TelegramConfigError ||
    (err instanceof Error && err.name === "TelegramConfigError")
  );
}

function isSendError(err: unknown): boolean {
  return (
    err instanceof TelegramSendError ||
    (err instanceof Error && err.name === "TelegramSendError")
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = calculatorLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const { website, ...payload } = parsed.data;

  // Honeypot: pretend success so bots do not retry.
  if (website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Recompute the line totals + grand total server-side so the Telegram
  // message is internally consistent regardless of what the client posted.
  const items = payload.items.map((item) => ({
    ...item,
    lineTotal: Math.round(item.qty * item.priceDkk),
  }));
  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const safePayload = { ...payload, items, total };

  if (!isTelegramConfigured()) {
    console.warn("[api/calculator-lead] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  try {
    await sendCalculatorLeadToTelegram(safePayload);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (isConfigError(err)) {
      console.warn("[api/calculator-lead] Telegram credentials missing at send time");
      return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
    }
    if (isSendError(err)) {
      console.error("[api/calculator-lead] Telegram delivery failed");
      return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
    }
    console.error("[api/calculator-lead] Unexpected error");
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
}
